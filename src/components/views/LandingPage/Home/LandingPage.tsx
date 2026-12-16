import { IUnit } from "@/types/unit";
import HeroSection from "./HeroSection"
import PromotionSection from "./PromotionSection";
import DiscountUnitsSection from "./DiscountUnitsSection";
import FAQSection from "./FAQSection";

type Props = {
  discountUnits: IUnit[] | []
}
const LandingPage = (props: Props) => {
  const {
    discountUnits
  } = props;


  return (
    <div>
      <HeroSection />

      <PromotionSection />

      {discountUnits.length > 0 && (
        <DiscountUnitsSection data={discountUnits} />
      )}

      <FAQSection />
    </div>
  )
}

export default LandingPage;