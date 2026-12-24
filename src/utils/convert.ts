export const convertDiscount = (price: number, discount:number) => {
    return (price - (price / 100 * discount))
}

export const convertIDR = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(value);
}


export const convertFormatDate = (date: Date) : string => {
    if(!date) return "dd/mm/yyyy";

    return date.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    })
}

export const convertFormatDate2 = (date: Date | string) : string => {
    let data = date
    if(typeof date === "string") {
        data = new Date(date)
    }
    return (data as Date).toLocaleDateString("id-ID", {
        timeZone: "Asia/Jakarta",
        day: "2-digit",
        month: "short",
        year: "numeric",
    })
}

export const convertFormatDate3 = (date: Date | string) : string => {
    let data = date
    if(typeof date === "string") {
        data = new Date(date)
    }
    return (data as Date).toLocaleDateString("id-ID", {
        timeZone: "Asia/Jakarta",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    })
}

export const convertFormatTime = (date: Date | string) : string => {
    let data = date
    if(typeof date === "string") {
        data = new Date(date)
    }
    return (data as Date).toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit"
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


export const convertStringToDate = (string: string) => {
    const date = new Date(string);
    
    return date;
}

export const convertToLocaleDateFull = (date: Date) => {
    return date.toLocaleString("id-ID", {
        timeZone: "Asia/Jakarta",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    })
}