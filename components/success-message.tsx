
"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle, X } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
}: SuccessMessageProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl animate-in fade-in zoom-in duration-300">
        <button
          type="button"
          onClick={onContinue}
          aria-label="Close success message"
          className="absolute right-4 top-4 rounded-full p-2 text-gray-500 transition hover:bg-gray-100"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
          <CheckCircle className="h-12 w-12 text-green-600" />
        </div>

        <h2
          id="success-title"
          className="mb-3 text-2xl font-bold text-[#00418d]"
        >
          {title}
        </h2>

        <p className="mb-7 leading-relaxed text-gray-600">
          {message}
        </p>

        <button
          type="button"
          onClick={onContinue}
          className="rounded-lg bg-[#00418d] px-8 py-3 font-semibold text-white transition hover:bg-[#00336f]"
        >
          {buttonText}
        </button>
      </div>
    </div>,
    document.body
  );
}
