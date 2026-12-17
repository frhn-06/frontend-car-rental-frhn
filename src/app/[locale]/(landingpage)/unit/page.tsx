import Units from "@/components/views/LandingPage/Units";
import { getLocale } from "next-intl/server";

type Props = {
  searchParams: Promise<{
    page?: string;
    category?: string;
    start?: string;
    end?: string;
  }>;
};

const PageUnit = async (props: Props) => {
  const {
    searchParams
  } = props

  const {page, category, start, end} = await searchParams;

  const params = new URLSearchParams({
    limit: "9",
  });
  
  if(page) params.set("page", page);
  if(category) params.set("category", category);
  if(start) params.set("start", start);
  if(end) params.set("end", end);

  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/unit/find-all?${params}`,{next: {revalidate: 60}});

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
    <Units units={result} locale={locale} />
  )
}

export default PageUnit;