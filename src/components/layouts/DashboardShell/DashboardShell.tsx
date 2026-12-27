import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./AppSidebar";
import { IUserAuth } from "@/types/user";
import sidebarItems from "./sidebarItems";

type Props = {
	children: React.ReactNode;
	user: IUserAuth | undefined;
	locale: "id" | "en"
}

const DashboardShell = (props : Props) => {
	const {
		children,
		user,
		locale
	} = props;


	const sidebarItem =
    	user?.role === "ADMIN" ? sidebarItems.admin(locale) :
		user?.role === "STAFF" ? sidebarItems.staff(locale) :
		sidebarItems.customer(locale)

		console.log("Current user role:", user?.role);

	return (
		<div className="w-full h-svh overflow-y-hidden ">
			<SidebarProvider>
				<AppSidebar
					sidebarItem={sidebarItem}
					locale={locale}
				/>
				
				<main className="flex-1 min-w-0">
					{children}
				</main>
			</SidebarProvider>
		</div>
	)
}

export default DashboardShell;