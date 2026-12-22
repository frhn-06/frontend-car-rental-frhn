export const countTotalDailyRatePerPeriode = (
    dailyRate: number,
    startAt: Date,
    endAt: Date
): number => {
    const durationInMs = endAt.getTime() - startAt.getTime();

    const durationInHours = Math.ceil(
        durationInMs / (1000 * 60 * 60)
    );

    const hourlyRate = dailyRate / 24;

    return Math.round(hourlyRate * durationInHours);
};



export const countTotalDailyRatePerPEriodeDp = (total:number, dp: number) => {
    return total * dp / 100;
}


