import { IUnit } from "@/types/unit";
import UnitImage from "./UnitImage";
import UnitInfo from "./UnitInfo";
import BookingInput from "./BookingInput";

type Props = {
  locale: "id" | "en";
  unit: IUnit;
}

const DetailUnit = (props: Props) => {
  const {
    locale,
    unit
  } = props

  return (
    <div className="bg-white h-full">
      <div className="w-full max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row">
          <div className="flex-5 md:p-4 min-w-0 flex flex-col gap-8">
            <UnitImage
              image={`${unit.image}`}
              images={unit?.images || []}
            />

            <UnitInfo 
              data={unit}
              locale={locale}
            />
          </div>

          <div className="flex-4 p-4">
            <BookingInput
              data={unit} 
              locale={locale} 
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetailUnit