import { isAvatar } from "@/lib/avatar";
import { createClient } from "@/lib/supabase/server";

/** The signed-in learner's own picture. The ?v= in its address changes with the picture, so browsers can keep it. */
export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new Response(null, { status: 401 });
  const { data } = await supabase.from("profiles").select("avatar").eq("id", user.id).maybeSingle();
  if (!isAvatar(data?.avatar)) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(Buffer.from(data.avatar.split(",")[1], "base64")), {
    headers: { "Content-Type": "image/jpeg", "X-Content-Type-Options": "nosniff", "Cache-Control": "private, max-age=31536000, immutable" },
  });
}
