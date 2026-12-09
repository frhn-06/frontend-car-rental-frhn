export const convertDiscount = (price: number, discount:number) => {
    return (price - (price / 100 * discount))
}

export const convertIDR = (number: number) => {
    return number.toLocaleString("id-ID")
}