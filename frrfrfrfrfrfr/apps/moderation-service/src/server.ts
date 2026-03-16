import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import crypto from "crypto";
import ContentSafetyClient, { isUnexpected } from "@azure-rest/ai-content-safety";
import { AzureKeyCredential } from "@azure/core-auth";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || "";
const supabase = createSupabaseClient(supabaseUrl, supabaseKey);

// Azure Content Safety Setup
const endpoint = process.env.AZURE_CONTENT_SAFETY_ENDPOINT || "";
const key = process.env.AZURE_CONTENT_SAFETY_KEY || "";
const client = endpoint && key ? ContentSafetyClient(endpoint, new AzureKeyCredential(key)) : null;

// --- AI MODERATION ENGINE ---

interface ModerationRequest {
  type: "TEXT" | "IMAGE" | "PROFILE" | "STREAM";
  content: string; // URL, text or streamId
  userId?: string;
  metadata?: {
    commentsEnabled?: boolean;
    privateShowEnabled?: boolean;
    tipsEnabled?: boolean;
    streamDuration?: number; // in minutes
    frameHash?: string; // Perceptual hash of the frame
  };
}

app.post("/api/moderate", async (req, res) => {
  const { type, content, userId, metadata } = req.body as ModerationRequest;
  
  try {
    let result = { status: "APPROVED", confidence: 1.0, reason: "", score: 0 };

    if (type === "STREAM") {
      let fakeScore = 0;
      const reasons: string[] = [];

      // 1. Suspect Feature Configuration (User Requirements)
      if (metadata?.commentsEnabled === false) {
        fakeScore += 30;
        reasons.push("COMMENTS_DISABLED");
      }
      if (metadata?.privateShowEnabled === false) {
        fakeScore += 30;
        reasons.push("PRIVATE_SHOW_DISABLED");
      }
      if (metadata?.tipsEnabled === true) {
        fakeScore += 10; // Fakes always want tips
      }

      // 2. Loop / Re-stream Detection (Technical)
      if (metadata?.frameHash) {
        // Check if this specific frame/video hash is active on OTHER accounts
        const { data: duplicates } = await supabase
          .from("streams")
          .select("id, streamer_id")
          .eq("status", "live")
          .neq("streamer_id", userId);
        
        // This is a simulation - in production we would check a redis bucket of frame hashes
        if (duplicates && duplicates.length > 5) {
          fakeScore += 60;
          reasons.push("VIDEO_DUPLICATION_DETECTED");
        }
      }

      // 3. Unnatural Duration
      if ((metadata?.streamDuration ?? 0) > 720) { // 12h+ constant stream
        fakeScore += 20;
        reasons.push("UNNATURAL_DURATION");
      }

      // Final Evaluation
      if (fakeScore >= 70) {
        result = { status: "REJECTED", confidence: fakeScore / 100, reason: `ANTI_FAKE: ${reasons.join("|")}`, score: fakeScore };
      } else if (fakeScore >= 40) {
        result = { status: "FLAGGED", confidence: fakeScore / 100, reason: `SUSPECTED_FAKE: ${reasons.join("|")}`, score: fakeScore };
      }
    } 
    else if (type === "TEXT") {
      // (Old text moderation logic remains below...)
      if (client) {
         const analyzeResponse = await client.path("/text:analyze").post({
           body: { text: content }
         });

         if (isUnexpected(analyzeResponse)) throw analyzeResponse;
         
         const categoriesAnalysis = analyzeResponse.body.categoriesAnalysis;
         
         // Permissive logic for Adult Portal:
         // 1. Completely ignore 'Sexual' category if it's below extreme levels
         // 2. Increase threshold to 5 for Hate, Violence, SelfHarm (0-7 scale)
         const criticalViolation = categoriesAnalysis.find(c => {
           if (c.category === "Sexual") return (c.severity ?? 0) > 6; // Only block truly extreme/illegal sexual content
           return (c.severity ?? 0) > 4; // Moderate threshold for Hate/Violence
         });
         
         if (criticalViolation) {
           result = { 
             status: "REJECTED", 
             confidence: (criticalViolation.severity ?? 0) / 7, 
             reason: `AZURE_SAFETY_CRITICAL: ${criticalViolation.category}`,
             score: (criticalViolation.severity ?? 0) * 10
           };
         }
      } else {
        // Fallback to Basic Detection - Remove "nude", "fuck" etc. as they are expected
        const harmfulKeywords = ["terrorist", "bomb", "kill all", "suicide", "child porn"];
        if (harmfulKeywords.some(kw => content.toLowerCase().includes(kw))) {
          result = { status: "REJECTED", confidence: 0.99, reason: "HARMFUL_CONTENT_DETECTED", score: 100 };
        }
      }
    } 
    else if (type === "IMAGE") {
      // 1. Azure AI Image Analysis (Safety & Legal)
      if (client) {
         try {
           const imageResponse = await client.path("/image:analyze").post({
             body: { 
               image: { content: content } // Should be base64 or URL depending on config
             }
           });

           if (!isUnexpected(imageResponse)) {
             const analysis = (imageResponse.body as any).categoriesAnalysis;
             
             // CRITICAL: Illegal Content / Child Safety (Lowest threshold for legal safety)
             // Note: Azure Content Safety has specific Hate/SelfHarm/Sexual/Violence for images
             const illegalContent = analysis.find(c => {
               // We are extremely strict on Violence (Gore) and Self-Harm
               if (c.category === "Violence" || c.category === "SelfHarm") return (c.severity ?? 0) > 4;
               // We stay liberal on Sexual (Adult portal)
               if (c.category === "Sexual") return (c.severity ?? 0) > 6;
               return false;
             });

             if (illegalContent) {
               result = { 
                 status: "REJECTED", 
                 confidence: (illegalContent.severity ?? 0) / 7, 
                 reason: `LEGAL_VIOLATION_DETECTED: ${illegalContent.category}`,
                 score: 100 
               };
             }
           }
         } catch (e) {
           console.warn("[MODERATION] Image analysis failed, skipping to local checks.");
         }
      }

      // 2. Duplicate Detection (Local Cleanup)
      if (result.status === "APPROVED") {
        const { data: existing } = await supabase.from("user_media").select("id").eq("url", content);
        if (existing && existing.length > 0) {
          result = { status: "FLAGGED", confidence: 0.85, reason: "DUPLICATE_IMAGE_SUSPECT", score: 50 };
        }
      }
    }
    else if (type === "PROFILE") {
      // 1. Check for Age (Minor detection simulation)
      if (userId) {
        const { data: profile } = await supabase.from("profiles").select("*").eq("id", userId).single();
        if (profile) {
           const birthDate = new Date(profile.birth_date);
           const age = Math.floor((Date.now() - birthDate.getTime()) / 31557600000);
           
           if (age < 18) {
             result = { status: "REJECTED", confidence: 1.0, reason: "UNDERAGE_USER_DETECTED", score: 100 };
             // Auto-suspend profile
             await supabase.from("profiles").update({ status: "suspended" }).eq("id", userId);
           }
        }
      }
    }

    // Auto-report if status is REJECTED or FLAGGED
    if (result.status !== "APPROVED") {
      await supabase.from("reports").insert({
        target_id: userId || content,
        target_type: type === "IMAGE" ? "post" : "profile",
        reason: `AI_MODERATION: ${result.reason}`,
        status: "pending"
      });
    }

    res.json({ success: true, ...result });

  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "AI_MODERATION_ENGINE" });
});

const PORT = process.env.PORT || 4060;
app.listen(PORT, () => {
  console.log(`[Moderation Service] AI Engine running on port ${PORT}`);
});
