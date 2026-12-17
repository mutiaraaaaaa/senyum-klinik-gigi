import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

/** On public pages: send a visitor who is already signed in to their home page. */
export function useRedirectSignedIn() {
  const navigate = useNavigate();
  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (active && data.session) void navigate({ to: "/beranda", replace: true });
    });
    return () => {
      active = false;
    };
  }, [navigate]);
}
