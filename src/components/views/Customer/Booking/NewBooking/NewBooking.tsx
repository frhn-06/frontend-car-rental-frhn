import { IBooking } from "@/types/booking"
import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import CardBooking from "./CardBooking"


type Props = {
	bookings: IBooking[]
	isLoading: boolean
	isError: boolean
	errorMessage: string
  refetch: () => void
  isRefetching: boolean
}
const NewBooking = (props: Props) => {
	const {
		bookings,
		isLoading,
		isError,
		errorMessage,
    refetch,
    isRefetching
	} = props;


	const RenderLoading = () => {
		return (
			Array.from({length: 3}).map((_,i) => (
				<div 
					key={i}
					className="shadow p-2 space-y-2"
				>
					<div className="flex items-center gap-2">
						<Skeleton className="w-19 h-19 rounded-lg aspect-square shrink-0" />

						<div className="flex-1 space-y-3">
							<div className="flex justify-between w-full">
								<Skeleton className="w-24 h-5" />
								<Skeleton className="w-12 h-5" />
							</div>

							<Skeleton className="w-24 h-4" />
							<Skeleton className="w-34 h-5" />
							<Skeleton className="w-full max-w-sm h-4" />
						</div>
					</div>
					<div className="border-t pt-2">
						<Skeleton className="w-14 h-5 ml-auto" />
					</div>
				</div>
			)) 
		)
	}


	const RenderError = () => {
		return (
			<div className="p-4">
				<p className="text-muted-foreground">
					{errorMessage}
				</p>
			</div>
		)
	}

	const RenderNotFound = () => {
		return (
			<div className="p-4">
				<p className="text-muted-foreground text-center">
					History booking is not found
				</p>
			</div>
		)
	}

	return (
		<Card className="p-1">
			<div className="flex flex-col gap-1">
				{isLoading || isRefetching ? (
					RenderLoading()
				): isError ? (
					RenderError()
				) : bookings?.length < 1 ? (
          RenderNotFound()
        ): (
					bookings?.map((data) => (
						<CardBooking
							key={data?.id}
							data={data}
              refetch={refetch}
						/>
					))
				)}
			</div>
		</Card>
	)
}

export default NewBooking