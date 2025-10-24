"use client";

import { useCallback, useState } from "react";
import clsx from "clsx";
import { useLocaleStore } from "../stores/useLocaleStore";

interface FileDropProps {
  id: string;
  onFiles: (files: FileList | null) => void;
}

export function FileDrop({ id, onFiles }: FileDropProps) {
  const [isDragging, setIsDragging] = useState(false);
  const t = useLocaleStore((state) => state.t);

  const handleDrop = useCallback(
    (event: React.DragEvent<HTMLLabelElement>) => {
      event.preventDefault();
      setIsDragging(false);
      onFiles(event.dataTransfer.files);
    },
    [onFiles]
  );

  return (
    <label
      htmlFor={id}
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={clsx(
        "flex cursor-pointer flex-col items-center justify-center rounded border-2 border-dashed p-6 text-center transition",
        isDragging
          ? "border-primary bg-primary/10 text-primary"
          : "border-gray-300 hover:border-primary"
      )}
    >
      <span className="font-medium">{t("fileDrop", "label")}</span>
      <span className="text-sm text-gray-500">{t("fileDrop", "hint")}</span>
      <input
        id={id}
        type="file"
        multiple
        className="sr-only"
        onChange={(event) => onFiles(event.target.files)}
      />
    </label>
  );
}
