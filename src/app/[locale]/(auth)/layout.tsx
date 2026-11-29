
type Props = {
  children: React.ReactNode;
}

export default function AuthLayout(props: Props) {
  const {
    children
  } = props;


  return (
    <div className="w-full h-full">
      {children}
    </div>
  )
}
