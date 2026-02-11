import { auth } from "@/auth";

export async function getSession() {
  return await auth();
}

export async function getCurrentUserId() {
  const session = await auth();
  return session?.user?.id;
}

export async function requireAuth() {
  const session = await auth();
  if (!session?.user?.id) {
    return null;
  }
  return session.user.id;
}
