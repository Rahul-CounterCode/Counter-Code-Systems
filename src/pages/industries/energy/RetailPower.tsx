import { SectorPageTemplate } from "@/components/sections/SectorPageTemplate";
import { retailPowerConfig } from "@/config/energySectorsConfig";

const RetailPower = () => {
  return <SectorPageTemplate config={retailPowerConfig} />;
};

export default RetailPower;
