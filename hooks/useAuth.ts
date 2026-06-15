import { useAuth } from "@/context/AuthContext";

export function useAuthHook() {
  const { user, appUser, loading, isAdmin, signOut } = useAuth();
  return { user, appUser, loading, isAdmin, signOut };
}
