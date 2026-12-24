
"use client";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

const ErrorPage = ({ error, reset }: Props) => {
  return (
    <div className="flex min-h-100 flex-col items-center justify-center gap-4">
      <h2 className="text-xl font-semibold">
        Gagal memuat hasil payment
      </h2>

      <p className="text-muted-foreground">
        Terjadi kesalahan saat mengambil data.
        Silakan coba kembali.
      </p>

      <button
        onClick={() => reset()}
        className="rounded-md bg-primary px-4 py-2 text-white"
      >
        Coba Lagi
      </button>
    </div>
  );
};

export default ErrorPage;
