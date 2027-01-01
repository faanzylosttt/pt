import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

export const cors: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-cron-secret",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, "Content-Type": "application/json" },
  });

export const env = (key: string) => Deno.env.get(key) ?? "";

export const svc = () =>
  createClient(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), {
    auth: { persistSession: false, autoRefreshToken: false },
  });

export async function requireAdmin(req: Request, db: any) {
  const raw = req.headers.get("Authorization") ?? "";
  const token = raw.replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const { data } = await db.auth.getUser(token);
  const email = data?.user?.email?.toLowerCase();
  if (!email) return null;
  const { data: row } = await db
    .from("admin_users")
    .select("email,role,permissions,active")
    .eq("email", email)
    .maybeSingle();
  if (!row?.active) return null;
  return row;
}

export function clientKeyOk(req: Request) {
  const allowed = [env("SUPABASE_ANON_KEY"), env("SUPABASE_PUBLISHABLE_KEY")].filter(Boolean);
  if (allowed.length === 0) return true;
  const key = req.headers.get("apikey") ?? "";
  return allowed.includes(key);
}

export async function readJson(req: Request): Promise<any> {
  try { return await req.json(); } catch { return {}; }
}