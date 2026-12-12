// The CLOSED universe of apps. The AI cannot invent anything outside this list.
const CATALOG = {
  webhook:      ["receive_data"],
  gmail:        ["send_email", "read_email"],
  slack:        ["send_message", "send_channel_message"],
  googlesheets: ["add_row", "read_rows"],
  airtable:     ["create_record", "update_record"],
  stripe:       ["payment_received", "refund_issued"],
  shopify:      ["new_order", "new_customer"],
  hubspot:      ["create_contact", "update_deal"],
  jira:         ["create_issue", "assign_issue"],
  typeform:     ["new_response"],
} as const;

type AppName = keyof typeof CATALOG;

const APP_NAMES = Object.keys(CATALOG) as AppName[];

// The JSON schema we FORCE the AI to fill out. This is the anti-hallucination core.
const WORKFLOW_TOOL = {
  name: "build_workflow",
  description: "Builds an automation workflow using ONLY the allowed apps and actions.",
  input_schema: {
    type: "object",
    properties: {
      name: { type: "string", description: "A short title for this automation." },
      trigger: {
        type: "object",
        properties: {
          app: { type: "string", enum: APP_NAMES },
          action: { type: "string", enum: ["receive_data", "new_order", "new_response", "payment_received", "new_customer"] },
        },
        required: ["app", "action"],
      },
      steps: {
        type: "array",
        items: {
          type: "object",
          properties: {
            app: { type: "string", enum: APP_NAMES },
            action: { type: "string" },
          },
          required: ["app", "action"],
        },
      },
    },
    required: ["name", "trigger", "steps"],
  },
};

// Validation: double-checks the AI didn't sneak in a fake app (defense in depth)
function isValid(w: any): boolean {
  if (!w?.trigger || !APP_NAMES.includes(w.trigger.app)) return false;
  if (!Array.isArray(w.steps)) return false;
  return w.steps.every((s: any) =>
    APP_NAMES.includes(s.app) && (CATALOG as any)[s.app]?.includes(s.action)
  );
}

// Keyword fallback = your existing "offline" brain (used if no key or AI fails)
function fallback(prompt: string) {
  const p = prompt.toLowerCase();
  let app: AppName = "webhook", action = "receive_data";
  let steps: any[] = [];
  if (p.includes("slack")) steps.push({ app: "slack", action: "send_message" });
  if (p.includes("gmail") || p.includes("email")) steps.push({ app: "gmail", action: "send_email" });
  if (p.includes("sheet")) steps.push({ app: "googlesheets", action: "add_row" });
  if (steps.length === 0) steps.push({ app: "slack", action: "send_message" });
  return { name: prompt, trigger: { app, action }, steps };
}

export async function generateWorkflow(prompt: string) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return fallback(prompt); // works even without a key

  const system = `You are a workflow builder. You MUST only use apps/actions from this catalog: ${JSON.stringify(CATALOG)}. Never invent apps. Always call the build_workflow tool.`;

  // Retry loop: if AI returns invalid JSON, make it try again (max 2x)
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-3-5-haiku-20241022", // swap to "claude-3-5-sonnet-20241022" for max smarts
        max_tokens: 1024,
        system,
        tools: [WORKFLOW_TOOL],
        tool_choice: { type: "tool", name: "build_workflow" }, // FORCES structured output
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await res.json();
    const toolUse = data.content?.find((b: any) => b.type === "tool_use");
    const workflow = toolUse?.input;

    if (workflow && isValid(workflow)) return workflow; // ✅ clean, valid, no hallucination

    // ❌ invalid → nudge the model and retry
    if (attempt === 0) {
      // (a real app would append a corrective message here; we just retry)
    }
  }

  return fallback(prompt); // never break the app
}