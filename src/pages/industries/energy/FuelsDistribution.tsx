import { SectorPageTemplate } from "@/components/sections/SectorPageTemplate";
import { fuelsDistributionConfig } from "@/config/energySectorsConfig";

const FuelsDistribution = () => {
  return <SectorPageTemplate config={fuelsDistributionConfig} />;
};

export default FuelsDistribution;
