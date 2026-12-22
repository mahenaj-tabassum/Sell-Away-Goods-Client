import { api } from "@/lib/api";

export type Profile = {
  name: string;
  email: string;
  profileImage?: string | null;
  phone?: string;
  address?: string;
  businessName?: string;
  businessDescription?: string;
};

export async function getProfile() {
  const d = await api<Partial<Profile> & { user?: Profile }>("/users/me");
  return (d.user ?? d) as Profile;
}

export const updateProfile = (body: Partial<Profile>) =>
  api("/users/me", { method: "PATCH", body: JSON.stringify(body) });
