export const listFaq = (locale: "id" | "en") => [
    {
        question: locale === "id" ?
            "Bagaimana cara menyewa mobil?" :
            "",
        answer: locale === "id" ?
            "Pilih mobil yang kamu inginkan, tentukan tanggal penyewaan, lengkapi informasi pemesanan, lalu selesaikan pembayaran sesuai instruksi." :
            "",
    },
    {
        question: locale === "id" ?
            "Apa saja persyaratan untuk menyewa mobil?" :
            "",
        answer: locale === "id" ?
            "Persyaratan penyewaan dapat berbeda berdasarkan jenis layanan. Informasi identitas dan dokumen pendukung mungkin diperlukan." :
            "",
    },
    {
        question: locale === "id" ?
            "Apakah harga sewa sudah termasuk biaya bahan bakar?" :
            "",
        answer: locale === "id" ?
            "Harga sewa mobil belum tentu mencakup bahan bakar, tol, parkir, atau biaya operasional lainnya. Periksa detail ketentuan pada layanan yang dipilih." :
            "",
    },
    {
        question: locale === "id" ?
            "Apakah saya bisa membatalkan pemesanan?" :
            "",
        answer: locale === "id" ?
            "Pembatalan mengikuti kebijakan yang berlaku. Periksa ketentuan pembatalan sebelum menyelesaikan pemesanan." :
            "",
    },
    {
        question: locale === "id" ?
            "Bagaimana jika mobil yang saya inginkan tidak tersedia?" :
            "",
        answer: locale === "id" ?
            "Kamu bisa memilih mobil lain yang tersedia pada tanggal penyewaan yang diinginkan." :
            "",
    },
    {
        question: locale === "id" ?
            "Apakah tersedia layanan dengan sopir?" :
            "",
        answer: locale === "id" ?
            "Ketersediaan layanan dengan sopir bergantung pada pilihan layanan yang disediakan oleh rental." :
            "",
    }
]