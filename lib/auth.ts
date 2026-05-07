import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import type { User, UserRole } from '@/types/database';

export async function getUser(): Promise<User | null> {
  const supabase = await createClient();

  // Try getUser first, fall back to getSession
  let authUser = null;
  try {
    const { data: { user } } = await supabase.auth.getUser();
    authUser = user;
  } catch {
    // Fall back to session
  }

  if (!authUser) {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      authUser = session?.user ?? null;
    } catch {
      // Session also failed
    }
  }

  if (!authUser) return null;

  const { data } = await supabase
    .from('users')
    .select('*')
    .eq('id', authUser.id)
    .single();

  return data as User | null;
}

export async function requireAuth(): Promise<User> {
  const user = await getUser();
  if (!user) redirect('/login');
  return user;
}

export async function requireRole(role: UserRole): Promise<User> {
  const user = await requireAuth();
  if (user.role !== role) {
    redirect(user.role === 'admin' ? '/admin' : '/portal');
  }
  return user;
}

export async function requireAdmin(): Promise<User> {
  return requireRole('admin');
}

export async function requireClient(): Promise<User> {
  return requireRole('client');
}
