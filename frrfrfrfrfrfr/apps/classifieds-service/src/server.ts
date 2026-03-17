import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_ANON_KEY || "";
const supabase = createClient(supabaseUrl, supabaseKey);

app.get("/api/ads", async (req, res) => {
  const { category, city, minPrice, maxPrice } = req.query;

  try {
    let query = supabase
      .from("services")
      .select("*, service_media (url), profiles(username)")
      .eq("status", "active");

    if (category) query = query.eq("category", category);
    if (city) query = query.ilike("location", `%${city}%`);
    if (minPrice) query = query.gte("price", minPrice);
    if (maxPrice) query = query.lte("price", maxPrice);

    const { data: services, error } = await query
      .order("created_at", { ascending: false });

    if (error) throw error;

    const formattedAds = (services || []).map(s => ({
      id: s.id,
      title: s.title,
      description: s.description,
      price: s.price,
      currency: "PLN",
      location: s.location || "Polska",
      category: s.category || "Inne",
      author: s.profiles?.username || "Anonim",
      gallery: s.service_media.map((m: any) => m.url),
      contact: "Hidden - Unlock with Tokens", // Placeholder for actual contact masking
      createdAt: s.created_at
    }));

    res.json(formattedAds);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/categories", (req, res) => {
  res.json([
    { id: "kobiety", name: "Kobiety", icon: "woman" },
    { id: "mezczyzni", name: "Mężczyźni", icon: "man" },
    { id: "pary", name: "Pary", icon: "people" },
    { id: "masaze", name: "Masaże", icon: "spa" }
  ]);
});

app.post("/api/ads/create", async (req, res) => {
  const { userId, title, description, category, price, location, contactPhone, contactEmail } = req.body;
  try {
    const { data: ad, error } = await supabase
      .from("services")
      .insert({
        user_id: userId,
        title,
        description,
        category,
        price,
        location,
        contact_phone: contactPhone,
        contact_email: contactEmail,
        status: "active"
      })
      .select()
      .single();

    if (error) throw error;
    res.json({ success: true, ad });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/ads/:adId", async (req, res) => {
  const { adId } = req.params;
  const { title, description, price, location } = req.body;
  try {
    const { data: ad, error } = await supabase
      .from("services")
      .update({ title, description, price, location, updated_at: new Date() })
      .eq("id", adId)
      .select()
      .single();

    if (error) throw error;
    res.json({ success: true, ad });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/ads/:adId", async (req, res) => {
  const { adId } = req.params;
  try {
    const { error } = await supabase
      .from("services")
      .update({ status: "inactive" })
      .eq("id", adId);

    if (error) throw error;
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/ads/:adId/unlock-contact", async (req, res) => {
  const { adId } = req.params;
  const { userId } = req.body;
  const unlockCost = 5;

  try {
    const { data: ad, error: adError } = await supabase
      .from("services")
      .select("contact_phone, contact_email, user_id")
      .eq("id", adId)
      .single();

    if (adError || !ad) return res.status(404).json({ error: "Ad not found" });

    const axios = require("axios");
    const billingResponse = await axios.post(`${process.env.BILLING_SERVICE_URL || 'http://localhost:4020'}/api/spend`, {
      userId,
      amount: unlockCost,
      type: "contact_unlock",
      referenceId: adId,
      targetUserId: ad.user_id
    });

    if (billingResponse.data.success) {
      res.json({
        success: true,
        contact: {
          phone: ad.contact_phone,
          email: ad.contact_email
        }
      });
    } else {
      res.status(402).json({ error: "Insufficient tokens" });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/ads/:adId", async (req, res) => {
  const { adId } = req.params;
  try {
    const { data: ad, error } = await supabase
      .from("services")
      .select("*, service_media(url), profiles(username, avatar_url)")
      .eq("id", adId)
      .single();

    if (error) throw error;

    const { data: currentAd } = await supabase
      .from("services")
      .select("views_count")
      .eq("id", adId)
      .single();
    
    if (currentAd) {
      await supabase
        .from("services")
        .update({ views_count: (currentAd.views_count || 0) + 1 })
        .eq("id", adId);
    }

    res.json(ad);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "CLASSIFIEDS_MARKETPLACE" });
});

const PORT = process.env.PORT || 4030;
app.listen(PORT, () => {
  console.log(`[Classifieds Service] Running on port ${PORT}`);
});
