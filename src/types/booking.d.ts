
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
