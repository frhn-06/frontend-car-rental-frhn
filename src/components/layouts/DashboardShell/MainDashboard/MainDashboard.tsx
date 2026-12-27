import { IUserAuth } from "@/types/user";

type Props = {
  children: React.ReactNode;
  user?: IUserAuth;
  title?: string;
  description?: string;
}

const MainDashboard = (props: Props) => {
  const {
    children,
    title,
    description
  } = props;


  return (
    <div className="px-4 py-8 md:px-6 bg-secondary min-h-full">

      {(title && description) && (
        <div className="bg-primary-foreground p-4 mb-4 md:mb-6 flex items-center justify-between border border-b border-border rounded-2xl">
          <div>
            <h1 className="text-lg font-semibold text-foreground">
              {title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {description}
            </p>
          </div>
        </div>
      )}

      

      {children}
    </div>
  )
}

export default MainDashboard;