"use client";

import { useEffect, useRef } from "react";
import IconButton from "./IconButton";

/** A full-screen panel for phones and tablets. The browser keeps focus inside and closes it on Escape. */
export default function Sheet({ title, onClose, footer, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-white text-ink open:flex open:flex-col"
    >
      <div className="flex items-center gap-3 border-b border-line-light px-4 py-2.5">
        <IconButton icon="close" size={24} label="Close" onClick={onClose} />
        <p className="type-h3">{title}</p>
      </div>
      <div className="flex-1 overflow-y-auto overscroll-contain p-4 md:px-6">{children}</div>
      {footer && <div className="border-t border-line-light bg-white p-4 md:px-6">{footer}</div>}
    </dialog>
  );
}
