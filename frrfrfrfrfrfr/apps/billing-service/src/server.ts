import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { randomUUID } from "crypto";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

const supabaseUrl = process.env.SUPABASE_URL || "";
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || "";
const supabase = createClient(supabaseUrl, supabaseKey);

// Helper to get wallet
async function getWallet(userId: string) {
  let { data: wallet, error } = await supabase
    .from("tokens_wallet")
    .select("*")
    .eq("user_id", userId)
    .single();

  if (error && error.code === "PGRST116") {
    const { data: newWallet, error: createError } = await supabase
      .from("tokens_wallet")
      .insert({ user_id: userId, balance: 0 })
      .select()
      .single();
    if (createError) throw createError;
    return newWallet;
  }
  if (error) throw error;
  return wallet;
}

// --- TOKEN SERVICE ---

app.get("/api/wallet", async (req, res) => {
  const userId = req.query.userId as string || "00000000-0000-0000-0000-000000000000";
  try {
    const wallet = await getWallet(userId);
    const { data: transactions } = await supabase
      .from("token_transactions")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(20);

    res.json({ ...wallet, transactions: transactions || [] });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/spend", async (req, res) => {
  const { userId, amount, type, referenceId, targetUserId } = req.body;
  const numAmount = parseFloat(amount);

  try {
    const wallet = await getWallet(userId);
    if (parseFloat(wallet.balance) < numAmount) {
      return res.status(400).json({ success: false, error: "Insufficient funds" });
    }

    const newBalance = parseFloat(wallet.balance) - numAmount;
    await supabase.from("tokens_wallet").update({ balance: newBalance }).eq("user_id", userId);
    
    // Log user expense
    await supabase.from("token_transactions").insert({
      user_id: userId,
      type: type || "tip",
      amount: -numAmount,
      reference_id: referenceId,
      target_user_id: targetUserId
    });

    // If there is a target (model), credit their wallet
    if (targetUserId) {
      const modelWallet = await getWallet(targetUserId);
      const earnings = numAmount * 0.7; // 70% commission for the model
      const newModelBalance = parseFloat(modelWallet.balance) + earnings;
      
      await supabase.from("tokens_wallet").update({ balance: newModelBalance }).eq("user_id", targetUserId);
      
      // Log model earning
      await supabase.from("token_transactions").insert({
        user_id: targetUserId,
        type: "earning",
        amount: earnings,
        reference_id: referenceId,
        target_user_id: userId // who paid
      });
    }

    res.json({ success: true, newBalance });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/model/earnings", async (req, res) => {
  const { modelId } = req.query;
  if (!modelId) return res.status(400).json({ error: "modelId required" });

  try {
    const { data: earnings, error } = await supabase
      .from("token_transactions")
      .select("*")
      .eq("user_id", modelId)
      .eq("type", "earning")
      .order("created_at", { ascending: false });

    if (error) throw error;

    const total = earnings?.reduce((sum, tx) => sum + tx.amount, 0) || 0;
    const today = earnings?.filter(tx => new Date(tx.created_at).toDateString() === new Date().toDateString())
                           .reduce((sum, tx) => sum + tx.amount, 0) || 0;

    res.json({ total, today, history: earnings || [] });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// --- PAYMENT GATEWAYS (CARD/BLIK/CRYPTO) ---

app.post("/api/payments/card", async (req, res) => {
  const { userId, amount, cardNumber, cvc, expiry } = req.body;
  // Simulation of Stripe/Adyen
  const success = !cardNumber.endsWith("0000"); // Mock failure for specific numbers
  
  if (success) {
    const tokens = Math.floor(amount * 10); // 1 USD = 10 Tokens
    const wallet = await getWallet(userId);
    const newBalance = parseFloat(wallet.balance) + tokens;
    
    await supabase.from("tokens_wallet").update({ balance: newBalance }).eq("user_id", userId);
    await supabase.from("token_transactions").insert({
      user_id: userId,
      type: "purchase",
      amount: tokens,
      reference_id: randomUUID()
    });

    res.json({ success: true, message: "Payment successful", tokensAdded: tokens });
  } else {
    res.status(400).json({ success: false, error: "Card declined" });
  }
});

app.post("/api/payments/blik", async (req, res) => {
  const { userId, amount, blikCode } = req.body;
  if (!blikCode || blikCode.length !== 6) return res.status(400).json({ error: "Invalid BLIK code" });

  // Simulation
  const tokens = Math.floor(amount * 10);
  const wallet = await getWallet(userId);
  await supabase.from("tokens_wallet").update({ balance: parseFloat(wallet.balance) + tokens }).eq("user_id", userId);
  
  res.json({ success: true, tokensAdded: tokens });
});

app.post("/api/payments/crypto", async (req, res) => {
  const { userId, amount, currency = "BTC" } = req.body;
  // Simulation of BitPay/Coinbase Commerce
  const address = `crypto_box_${randomUUID()}`;
  
  res.json({ 
    success: true, 
    depositAddress: address, 
    amountCrypto: amount / 50000, 
    message: "Waiting for blockchain confirmation..." 
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "BILLING_SERVICE_PAYMENTS" });
});

const PORT = process.env.PORT || 4020;
app.listen(PORT, () => {
  console.log(`[Billing Service] Running on port ${PORT}`);
});
