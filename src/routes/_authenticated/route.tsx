import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { PageSpinner } from "@/components/states";
import { supabase } from "@/integrations/supabase/client";

// The session is stored in the browser, so this subtree renders on the client only.
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
    return { user: data.user };
  },
  pendingComponent: PageSpinner,
  component: () => <Outlet />,
});
