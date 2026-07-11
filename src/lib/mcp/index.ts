import { defineMcp } from "@lovable.dev/mcp-js";
import getCompanyOverview from "./tools/get-company-overview";
import listServices from "./tools/list-services";
import listIndustries from "./tools/list-industries";

export default defineMcp({
  name: "counter-code-mcp",
  title: "Counter Code",
  version: "0.1.0",
  instructions:
    "Public information about Counter Code, a Salesforce & RevOps consultancy for energy and industrial organizations. Use these tools to look up the company overview, services offered, and industry sectors served.",
  tools: [getCompanyOverview, listServices, listIndustries],
});