import { defineTool } from "@lovable.dev/mcp-js";

const services = [
  {
    name: "Salesforce Implementation & Integration",
    path: "/services",
    description:
      "Design, implement, and integrate Salesforce for complex industrial and energy operations.",
  },
  {
    name: "AI Strategy & Roadmap",
    path: "/services/ai-strategy-roadmap",
    description: "Executive-ready AI roadmap tailored to your data and operations.",
  },
  {
    name: "AI-Enabled Development",
    path: "/ai-enabled-development",
    description: "Ship production software faster with AI-native development practices.",
  },
];

export default defineTool({
  name: "list_services",
  title: "List Counter Code services",
  description: "Returns the services Counter Code offers, with descriptions and site paths.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(services, null, 2) }],
    structuredContent: { services },
  }),
});