import LandingPage from "@/components/views/LandingPage/Home";

export default async function Home() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/unit/find-all?limit=3&discount=true`, {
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

  const result = await response.json();


  return (
    <LandingPage discountUnits={result.data} />
  )
}
