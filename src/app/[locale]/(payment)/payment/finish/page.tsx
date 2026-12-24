import Payment from "@/components/views/Payment";
import { getLocale } from "next-intl/server";

type Props = {
  searchParams: Promise<{
    order_id?: string;
    status_code?: string;
    transaction_status?: string;
  }>;
};

const PagePaymentResult = async (props: Props) => {
  const {
    searchParams
  } = props

  const {order_id} = await searchParams;


  // const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL_LOCAL}/payment/find-by-transaction/${order_id}`,{next: {revalidate: 60}});
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/payment/find-by-transaction/${order_id}`,{next: {revalidate: 60}});

  if (!response.ok) {
    console.error(
      "Failed to fetch a payment:",
      response.status,
      response.statusText
    );

    throw new Error("Failed to fetch a payment");
  }

  const result = await response.json();

  const locale = (await getLocale()) as "id" | "en";

  return (
    <Payment locale={locale} payment={result.data} />
  )
}

export default PagePaymentResult;