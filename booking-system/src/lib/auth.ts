import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import type { User, UserRole } from '@/types/database';

export async function getUser(): Promise<User | null> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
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
