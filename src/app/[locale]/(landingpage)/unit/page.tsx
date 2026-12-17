import Units from "@/components/views/LandingPage/Units";
import { getLocale } from "next-intl/server";


const PageUnit = async () => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/unit/find-all?limit=9`,{next: {revalidate: 60}});

  if (!response.ok) {
    console.error(
      "Failed to fetch units:",
      response.status,
      response.statusText
    );

    throw new Error("Failed to fetch units");
  }

  const result = await response.json();

  const locale = (await getLocale()) as "id" | "en";

  return (
    <Units units={result.data} locale={locale} />
  )
}

export default PageUnit;