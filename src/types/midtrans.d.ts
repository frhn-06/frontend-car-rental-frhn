interface MidtransResult {
    finish_redirect_url?: string
    order_id?: string;
    transaction_status?: string;
    payment_type?: string;
}

interface MidtransSnap {
    pay: (
        token: string,
        options?: {
            onSuccess?: (result: MidtransResult) => void;
            onPending?: (result: MidtransResult) => void;
            onError?: (result: MidtransResult) => void;
            onClose?: () => void;
        }
    ) => void;
}

interface Window {
    snap: MidtransSnap;
}