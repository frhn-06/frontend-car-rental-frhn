import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card"
import { listFaq } from "./listFaq"
import { Link } from "@/i18n/navigation"
import { useTranslations } from "next-intl"

const FAQSection = () => {
  const t = useTranslations("HomePage.FAQSection")

  return(
    <section className="w-full bg-white">
      <div className="py-18 w-full max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row-reverse gap-6 p-4">
          <Card className="flex-1">
            <CardContent>
              <Accordion defaultValue={["plans"]}>
                {listFaq("id").map((item, i) => (
                  <AccordionItem key={i} value={i}>
                    <AccordionTrigger>{item.question}</AccordionTrigger>
                    <AccordionContent>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>


          <div className="flex-1">
            <h2 className="text-2xl md:text-4xl font-bold text-foreground">
              {t("title")}
            </h2>
            <p className="mt-4 text-foreground text-sm lg:text-base">
              {t("description")}
            </p>
            <Link href={""} className="block w-fit mt-6 px-4 py-3 rounded-lg bg-primary text-white">
              {t("linkToContact")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQSection