export const convertDiscount = (price: number, discount:number) => {
    return (price - (price / 100 * discount))
}

export const convertIDR = (number: number) => {
    return number.toLocaleString("id-ID")
}


export const convertFormatDate = (date: Date) : string => {
    if(!date) return "dd/mm/yyyy";

    return date.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    })
}


export const createFormatDate = (date: Date | undefined, time: string | undefined) => {
    if(date && time) {
        const [hour, minute] = time.split(":").map(Number);

        const result = new Date(date);
        result.setHours(hour, minute, 0, 0);

        return result
    }

    return undefined
}