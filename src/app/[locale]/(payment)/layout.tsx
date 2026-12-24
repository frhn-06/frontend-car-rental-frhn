
type Props = {
  children: React.ReactNode;
}

export default function PaymentLayout(props: Props) {
  const {
    children
  } = props;


  return (
    <div className="w-full min-h-full bg-white">
      {children}
    </div>
  )
}
