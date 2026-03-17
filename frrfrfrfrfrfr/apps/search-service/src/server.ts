import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "";
const supabase = createClient(supabaseUrl, supabaseKey);

app.get("/api/search", async (req, res) => {
  const { query, type, city } = req.query;
  const searchTerm = `%${query || ""}%`;
  const cleanSearchTerm = (query || "") as string;

  try {
    const results: any[] = [];

    // 1. Search Profiles
    if (!type || type === "PROFILE") {
      let q = supabase
        .from("profiles")
        .select("id, username, bio, location, role")
        .or(`username.ilike.${searchTerm},bio.ilike.${searchTerm}`);
      
      if (city) q = q.ilike("location", `%${city}%`);
      
      const { data: profiles } = await q.limit(15);
      (profiles || []).forEach(p => results.push({
        id: p.id,
        type: "PROFILE",
        name: p.username,
        category: p.role === "model" ? "Twórca" : "Użytkownik",
        city: p.location,
        description: p.bio
      }));
    }

    // 2. Search Services (Ads)
    if (!type || type === "AD") {
      let q = supabase
        .from("services")
        .select("id, title, category, location, description")
        .or(`title.ilike.${searchTerm},description.ilike.${searchTerm},category.ilike.${searchTerm}`);

      if (city) q = q.ilike("location", `%${city}%`);

      const { data: services } = await q.limit(15);
      (services || []).forEach(s => results.push({
        id: s.id,
        type: "AD",
        name: s.title,
        category: s.category || "Usługa",
        city: s.location,
        description: s.description
      }));
    }

    // 3. Search Streams
    if (!type || type === "STREAM") {
      const { data: streams } = await supabase
        .from("streams")
        .select("id, title, category, profiles(location)")
        .or(`title.ilike.${searchTerm},category.ilike.${searchTerm}`)
        .eq("status", "live")
        .limit(10);

      (streams || []).forEach((s: any) => results.push({
        id: s.id,
        type: "STREAM",
        name: s.title,
        category: s.category || "Live Stream",
        city: s.profiles?.location
      }));
    }

    // 4. Search Content Feed (Social)
    if (!type || type === "SOCIAL") {
      const { data: posts } = await supabase
        .from("posts")
        .select("id, content, profiles(username, location)")
        .ilike("content", searchTerm)
        .limit(10);

      (posts || []).forEach((p: any) => results.push({
        id: p.id,
        type: "SOCIAL",
        name: p.profiles?.username || "Użytkownik",
        category: "Post",
        city: p.profiles?.location,
        description: p.content
      }));
    }

    // 5. Search Dating Profiles
    if (!type || type === "DATING") {
      const { data: datingProfiles } = await supabase
        .from("profiles")
        .select("id, username, bio, location, role")
        .eq("role", "model")
        .ilike("username", searchTerm)
        .limit(10);

      (datingProfiles || []).forEach(p => results.push({
        id: p.id,
        type: "DATING",
        name: p.username,
        category: "Dating",
        city: p.location,
        description: p.bio
      }));
    }

    res.json(results);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

app.get("/api/suggestions", async (req, res) => {
  const { q } = req.query;
  if (!q) return res.json([]);
  
  try {
    const { data: profiles } = await supabase
      .from("profiles")
      .select("username")
      .ilike("username", `%${q}%`)
      .limit(3);

    const { data: services } = await supabase
      .from("services")
      .select("title")
      .ilike("title", `%${q}%`)
      .limit(3);
    
    const combined = [
      ...(profiles || []).map(p => p.username),
      ...(services || []).map(s => s.title)
    ].slice(0, 5);

    res.json(combined);
  } catch (e) {
    res.json([]);
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "SEARCH_SERVICE" });
});

const PORT = process.env.PORT || 4080;
app.listen(PORT, () => {
  console.log(`[Search Service] Running on port ${PORT}`);
});
