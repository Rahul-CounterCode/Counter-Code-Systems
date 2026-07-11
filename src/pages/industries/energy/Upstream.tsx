import { SectorPageTemplate } from "@/components/sections/SectorPageTemplate";
import { upstreamConfig } from "@/config/energySectorsConfig";

const UpstreamEnergy = () => {
  return <SectorPageTemplate config={upstreamConfig} />;
};

export default UpstreamEnergy;
