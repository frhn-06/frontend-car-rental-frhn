import QRCode from "qrcode";

export async function generateBookingQRCode(
    bookingCode: string,
    locale: string
): Promise<string> {
    const url = new URL(
        `/${locale}/staff/booking/${encodeURIComponent(bookingCode)}`,
        process.env.NEXT_PUBLIC_CLIENT_URL
    );

    return await QRCode.toDataURL(url.toString(), {
        width: 400,
        margin: 2,
        errorCorrectionLevel: "H",
        color: {
        dark: "#000000",
        light: "#FFFFFF",
        },
    });
}