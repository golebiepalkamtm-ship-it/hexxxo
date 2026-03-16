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

app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "CLASSIFIEDS_MARKETPLACE" });
});

const PORT = process.env.PORT || 4030;
app.listen(PORT, () => {
  console.log(`[Classifieds Service] Running on port ${PORT}`);
});
