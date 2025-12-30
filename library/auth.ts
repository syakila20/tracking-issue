import { prisma } from "./prisma";
import { supabaseServer } from "./supabase/server";

export async function syncUser() {
  const supabase = await supabaseServer();
  const { data } = await supabase.auth.getUser();

  if (!data.user) return null;

  return prisma.user.upsert({
    where: { id: data.user.id },
    update: {
      email: data.user.email!,
      name: data.user.user_metadata?.name ?? data.user.email!,
    },
    create: {
      id: data.user.id,
      email: data.user.email!,
      name: data.user.user_metadata?.name ?? data.user.email!,
    },
  });
}
