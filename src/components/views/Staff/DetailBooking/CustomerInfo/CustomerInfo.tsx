import { IUser } from "@/types/user";
import { useTranslations } from "next-intl";

type Props = {
  customer: IUser
  locale: "id" | "en"
}
const CustomerInfo = (props: Props) => {
  const {
    customer,
    locale
  } = props;


  return (
    <section className="rounded-xl border bg-card p-4 space-y-4">
      <h2 className="font-semibold">
        {locale === "id" ? "Informasi Penyewa" : "Customer Info"}
      </h2>
    
      <div className="space-y-1">
        <div className="grid grid-cols-2 gap-4">
          <p className="text-sm text-muted-foreground font-medium">
            {locale === "id" ? "Nama" : "Name"}
          </p>

          <p className="text-sm font-semibold">
            {customer?.name}
          </p>      
        </div>
        <div className="grid grid-cols-2 gap-4">
          <p className="text-sm text-muted-foreground font-medium">
            {locale === "id" ? "Email" : "Email"}
          </p>

          <p className="text-sm font-semibold">
            {customer?.email}
          </p>      
        </div>
        <div className="grid grid-cols-2 gap-4">
          <p className="text-sm text-muted-foreground font-medium">
            {locale === "id" ? "Telepon" : "Phone"}
          </p>

          <p className="text-sm font-semibold">
            {customer?.phone ?? "-"}
          </p>      
        </div>

      </div>
    
    </section>
  )
}

export default CustomerInfo