import { supabase } from "@/integrations/supabase/client";

export interface NotifyField {
  label: string;
  value: string;
}

export interface NotifySubmissionInput {
  source: string;
  fields: NotifyField[];
  idempotencyKey?: string;
}

/**
 * Sends a notification email to the team for any form submission on the site.
 * Fire-and-forget safe: always resolves, never throws into the caller.
 */
export async function notifySubmission({
  source,
  fields,
  idempotencyKey,
}: NotifySubmissionInput): Promise<void> {
  try {
    await supabase.functions.invoke("send-transactional-email", {
      body: {
        templateName: "form-submission-notification",
        idempotencyKey:
          idempotencyKey ||
          `${source.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}-${Math.random()
            .toString(36)
            .slice(2, 8)}`,
        templateData: {
          source,
          submittedAt: new Date().toLocaleString("en-US", {
            timeZone: "America/Chicago",
            dateStyle: "medium",
            timeStyle: "short",
          }),
          fields: fields.filter((f) => f.value !== undefined && f.value !== null),
        },
      },
    });
  } catch (err) {
    // Never block form submission on notification failures.
    console.warn("notifySubmission failed", err);
  }
}