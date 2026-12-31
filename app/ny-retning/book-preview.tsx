"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";

const basePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "";

const copy = {
  nb: {
    title: "Smakebit fra kapittel 1",
    note: "Bildet inneholder en triggeradvarsel. Sveip sideveis på mobil for å lese teksten.",
    close: "Lukk smakebiten",
    alt: "Omslag og første side av kapittel 1 i I pappas trygge armer",
  },
  en: {
    title: "Preview of chapter 1",
    note: "The image includes a content warning. Swipe sideways on mobile to read the text.",
    close: "Close preview",
    alt: "Cover and first page of chapter 1 of I pappas trygge armer",
  },
};

export function BookPreview({ label, language }: Readonly<{ label: string; language: "nb" | "en" }>) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const t = copy[language];

  useEffect(() => {
    function closeOnBackdropPress(event: PointerEvent) {
      const dialog = dialogRef.current;
      if (!dialog?.open) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
        dialog.close();
      }
    }

    document.addEventListener("pointerdown", closeOnBackdropPress);
    return () => document.removeEventListener("pointerdown", closeOnBackdropPress);
  }, []);

  return <>
    <button className="nd-book-preview-link" type="button" onClick={() => dialogRef.current?.showModal()}>{label} ↗</button>
    <dialog
      className="nd-book-dialog"
      ref={dialogRef}
      aria-labelledby={titleId}
    >
      <div className="nd-book-dialog-header">
        <div>
          <h2 id={titleId}>{t.title}</h2>
          <p>{t.note}</p>
        </div>
        <button type="button" onClick={() => dialogRef.current?.close()} aria-label={t.close}>×</button>
      </div>
      <div className="nd-book-dialog-content">
        <Image src={`${basePath}/i-pappas-trygge-armer-kapittel-1.png`} alt={t.alt} width={1024} height={1536} sizes="1024px" />
      </div>
    </dialog>
  </>;
}
