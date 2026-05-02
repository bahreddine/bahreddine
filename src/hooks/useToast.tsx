import { useEffect, useState } from "react";

export type ToastType = "success" | "danger" | "info";
export type ToastState = { type: ToastType; message: string } | null;

export function useToast() {
  const [toast, setToast] = useState<ToastState>(null);

  const showToast = (type: ToastType, message: string) => {
    setToast({ type, message });
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  return { toast, setToast, showToast };
}