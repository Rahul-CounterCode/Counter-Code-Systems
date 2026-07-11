import { SectorPageTemplate } from "@/components/sections/SectorPageTemplate";
import { midstreamConfig } from "@/config/energySectorsConfig";

const MidstreamEnergy = () => {
  return <SectorPageTemplate config={midstreamConfig} />;
};

export default MidstreamEnergy;
