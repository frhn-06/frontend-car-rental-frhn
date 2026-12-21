import DetailShell from "@/components/layouts/DetailShell";

type Props = {
  children: React.ReactNode;
}

export default async function DetailLayout(props: Props) {
  const {
    children
  } = props;

  
  return (
    <DetailShell>
      {children}
    </DetailShell>
  )
}
