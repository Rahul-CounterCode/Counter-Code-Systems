import { SectorPageTemplate } from "@/components/sections/SectorPageTemplate";
import { renewablesConfig } from "@/config/energySectorsConfig";

const RenewablesEnergy = () => {
  return <SectorPageTemplate config={renewablesConfig} />;
};

export default RenewablesEnergy;
