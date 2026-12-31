import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useHydrated, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";

export const authUserKey = ["auth", "user"] as const;

/** The signed-in member. The session lives in the browser, so it is unknown during server rendering. */
export function useAuth() {
  const hydrated = useHydrated();
  const session = useQuery({
    queryKey: authUserKey,
    queryFn: async () => (await supabase.auth.getSession()).data.session?.user ?? null,
    enabled: hydrated,
    staleTime: Infinity,
  });
  // A part of the page that hydrates late could otherwise read the cached session and
  // render differently from the server's HTML.
  const user = hydrated ? (session.data ?? null) : null;

  const profile = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", user?.id ?? "")
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: Boolean(user),
  });

  const metadataName: unknown = user?.user_metadata["full_name"];
  const name =
    profile.data?.full_name ||
    (typeof metadataName === "string" ? metadataName : "") ||
    user?.email ||
    "";

  return { user, name, isLoading: !hydrated || session.isPending };
}

export function useSignOut() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error } = await supabase.auth.signOut();
    if (error) toast.error("Could not log out. Please try again.");
    else {
      toast.success("You have been logged out.");
      await navigate({ to: "/auth", replace: true });
    }
  };
}
