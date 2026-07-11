import { defineTool } from "@lovable.dev/mcp-js";

const industries = [
  { name: "Energy (Overview)", path: "/industries/energy" },
  { name: "Upstream Energy", path: "/industries/energy/upstream" },
  { name: "Midstream", path: "/industries/energy/midstream" },
  { name: "Oilfield Services", path: "/industries/energy/oilfield-services" },
  { name: "Refining", path: "/industries/energy/refining" },
  { name: "Fuels Distribution & Retail", path: "/industries/energy/fuels-distribution-retail" },
  { name: "Retail Power", path: "/industries/energy/retail-power" },
  { name: "Renewables", path: "/industries/energy/renewables" },
  { name: "Industrial & Manufacturing", path: "/industries/industrial" },
];

export default defineTool({
  name: "list_industries",
  title: "List industries Counter Code serves",
  description:
    "Returns the list of energy and industrial sectors Counter Code specializes in, with their site paths.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(industries, null, 2) }],
    structuredContent: { industries },
  }),
});