// GET /api/status
// Kesehatan Olyuno untuk halaman /status. Hanya data umum: mode layanan, pesan, dan jumlah kejadian per hari.
// Butuh variabel SUPABASE_ANON_KEY di Cloudflare Pages (kunci publik, sama dengan yang dipakai aplikasi).
import { json } from "../_lib/github.js";
import { SUPABASE_URL } from "../_lib/supabase.js";

export async function onRequestGet({ env }) {
  if (!env || !env.SUPABASE_ANON_KEY) return json({ available: false }, 503, 30);
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/public_status`, {
      method: "POST",
      headers: {
        apikey: env.SUPABASE_ANON_KEY,
        Authorization: `Bearer ${env.SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json",
      },
      body: "{}",
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(`Supabase ${res.status}`);
    const d = await res.json();
    const mode = ["normal", "gangguan", "perbaikan"].includes(d.mode) ? d.mode : "normal";
    const days = (Array.isArray(d.days) ? d.days : []).map((x) => ({
      day: String(x.day || ""),
      crash: Number(x.crash) || 0,
      playback: Number(x.playback) || 0,
      load: Number(x.load) || 0,
    }));
    return json(
      { available: true, mode, message: String(d.message || "").slice(0, 160), updated: d.updated_at || null, days },
      200,
      30
    );
  } catch (_) {
    return json({ available: false }, 502, 15);
  }
}
