import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { supabase } from "@/integrations/supabase/client";

type Status = "loading" | "ready" | "already" | "invalid" | "success" | "error";

const Unsubscribe = () => {
  const [params] = useSearchParams();
  const token = params.get("token");
  const [status, setStatus] = useState<Status>("loading");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!token) {
      setStatus("invalid");
      return;
    }
    (async () => {
      try {
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
        const anon = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;
        const res = await fetch(
          `${supabaseUrl}/functions/v1/handle-email-unsubscribe?token=${encodeURIComponent(token)}`,
          { headers: { apikey: anon } }
        );
        const json = await res.json();
        if (json.valid) setStatus("ready");
        else if (json.reason === "already_unsubscribed") setStatus("already");
        else setStatus("invalid");
      } catch {
        setStatus("error");
      }
    })();
  }, [token]);

  const confirm = async () => {
    if (!token) return;
    setSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke(
        "handle-email-unsubscribe",
        { body: { token } }
      );
      if (error) setStatus("error");
      else if ((data as any)?.success) setStatus("success");
      else if ((data as any)?.reason === "already_unsubscribed") setStatus("already");
      else setStatus("error");
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="pt-32 pb-24 min-h-[60vh]">
        <div className="container-wide max-w-xl">
          <h1 className="text-3xl font-semibold text-foreground mb-4">Unsubscribe</h1>
          {status === "loading" && (
            <p className="text-muted-foreground">Checking your link…</p>
          )}
          {status === "ready" && (
            <>
              <p className="text-muted-foreground mb-6">
                Confirm you'd like to stop receiving emails from Counter Code.
              </p>
              <button
                onClick={confirm}
                disabled={submitting}
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
              >
                {submitting ? "Unsubscribing…" : "Confirm unsubscribe"}
              </button>
            </>
          )}
          {status === "success" && (
            <p className="text-foreground">You've been unsubscribed. Sorry to see you go.</p>
          )}
          {status === "already" && (
            <p className="text-foreground">This email is already unsubscribed.</p>
          )}
          {status === "invalid" && (
            <p className="text-foreground">This unsubscribe link is invalid or has expired.</p>
          )}
          {status === "error" && (
            <p className="text-foreground">Something went wrong. Please email will@countercode.io.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Unsubscribe;