import { Card, CardContent } from "@/components/ui/card";
import { IUnit } from "@/types/unit"
import { spesifications } from "./listSpesifications";

type Props = {
  data: IUnit
  locale: "id" | "en"
}

const UnitInfo = (props: Props) => {
  const {
    data,
    locale
  } = props;



  return (
    <Card className="bg-card">
      <CardContent>
        <h1 className="text-xl md:text-2xl font-bold text-foreground">
          Toyota Avanza
        </h1>

        <div className="mt-4">
          <h3 className="md:text-lg font-medium text-foreground">
            Spesifikasi Kendaraan
          </h3>
          <div className="grid grid-cols-2">
            {spesifications(data, locale).map((spek, i) => (
              <div key={i} className="flex gap-4 items-center">
                <div>
                  {spek.icon}
                </div>
                <div className="py-2">
                  <p className="text-xs md:text-sm font-light text-foreground">
                    {spek.label}
                  </p>
                  <p className="text-xs md:text-sm font-semibold text-foreground">
                    {spek.data}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default UnitInfo