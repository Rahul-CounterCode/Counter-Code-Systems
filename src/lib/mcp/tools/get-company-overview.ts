import { defineTool } from "@lovable.dev/mcp-js";

export default defineTool({
  name: "get_company_overview",
  title: "Get Counter Code company overview",
  description:
    "Returns Counter Code's tagline, description, primary contact email, and website.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const overview = {
      name: "Counter Code",
      tagline: "Salesforce & RevOps for Energy & Industrial",
      description:
        "We design, implement, and integrate Salesforce systems for energy and industrial organizations.",
      website: "https://countercode.io",
      contactEmail: "hello@countercode.io",
    };
    return {
      content: [{ type: "text", text: JSON.stringify(overview, null, 2) }],
      structuredContent: overview,
    };
  },
});