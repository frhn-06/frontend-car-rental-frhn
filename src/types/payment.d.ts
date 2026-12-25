import { IBooking } from "./booking";

export type IPayment = {
    id: number;
    bookingId: number

    amount: string
    type: string
    method: string
    status: string

    orderId: string
    paidAt: Date

    snapToken: string
    redirectUrl: string

    booking: IBooking

    createdAt: Date
    updatedAt: Date
}