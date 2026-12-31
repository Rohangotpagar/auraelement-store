export const supabaseUrl = (
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""
).trim();

export const supabaseAnonKey = (
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? ""
).trim();

export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const razorpayKeyId =
  process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "";

export const razorpayConfigured = Boolean(
  razorpayKeyId && process.env.RAZORPAY_KEY_SECRET,
);

export function assertServerSecret(name: string, value: string | undefined) {
  if (!value) {
    throw new Error(`${name} is not configured on the server.`);
  }
  return value;
}