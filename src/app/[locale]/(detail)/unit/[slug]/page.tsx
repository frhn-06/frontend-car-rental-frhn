
import DetailUnit from "@/components/views/DetailPage/DetailUnit";
import { getLocale } from "next-intl/server";


type Props = {
  params: Promise<{slug?: string}>
};


const PageUnitDetail = async (props: Props) => {
  const {
    params
  } = props;

  const {slug} = await params;

  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/unit/find-by-slug/${slug}`, {
    next: {revalidate: 60}
  });

  if (!response.ok) {
    console.error(
      "Failed to fetch discount units:",
      response.status,
      response.statusText
    );

    throw new Error("Failed to fetch discount units");
  }

  const result = await response.json()

  const locale = (await getLocale()) as "id" | "en";


  return (
    <DetailUnit locale={locale} unit={result?.data} />
  )
}

export default PageUnitDetail;