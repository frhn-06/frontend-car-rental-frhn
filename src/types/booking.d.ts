import { IPayment } from "./payment";
import { IUnit } from "./unit";
import { IUser } from "./user";

export type IBookingPayload = {
    paymentType: string;
    startAt: string;
    endAt: string;
}

export type IAvailableChecking = {
    startDate: ISO;
    startTime: string;
    endDate: Date;
    endTime: string;
}

export type IReadyPayloadAvailableChecking = {
    unitId: number
    startAt: string;
    endAt: string;
}

export type IDataDialog = {
    unitId: number;
    startAt: string;
    endAt: string;
}


export type IBookingResponse = {
    booking: {
        id: number;
        bookingCode: string;
        totalPrice: number;
        status: string;
    };
    payment: {
        id: number;
        amount: number;
        type: string;
        status: string;
        snapToken: string | null;
        redirectUrl: string | null;
    };
}

export type BookingStatus = 
    "PENDING_PAYMENT" | 
    "CANCELLED" | 
    "CONFIRMED" | 
    "COMPLETED" | 
    "ONGOING" | 
    "EXPIRED"


export type IBooking = {
    id: number;
    bookingCode: string;
    customerId: number;
    unitId: number

    startAt: Date
    endAt: Date

    totalPrice: Prisma.Decimal;

    dailyRate: Prisma.Decimal
    discount: number
    status: BookingStatus

    expiredAt: Date | null

    unit?: IUnit
    customer?: IUser
    payments?: IPayment[]

    createdAt: Date
    updatedAt: Date 
}





export type IBookingHandoverPayload = {
    driverName: string
    driverNik: string | number;     
    driverSimNumber?: string | number | undefined
}