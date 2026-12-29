// The immutable Supabase user ID is an authorization allowlist, not a credential.
// The same identity is enforced by database row-level security.
export const ADMIN_OWNER_ID = "18bd25fc-b014-4849-a321-9a4000376418";

export function isAdminOwner(user: { id: string } | null | undefined): boolean {
  return user?.id === ADMIN_OWNER_ID;
}
