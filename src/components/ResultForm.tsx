"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 as uuid } from "uuid";
import { useResultStore } from "../stores/useResultStore";
import { FileDrop } from "./FileDrop";
import { Badge } from "./Badge";
import { useLocaleStore } from "../stores/useLocaleStore";

const resultSchema = z.object({
  description: z.string().min(10),
  location: z.string().min(2),
  category: z.string().min(2),
  severity: z.string().refine((value) => !Number.isNaN(Number(value)) && Number(value) >= 1 && Number(value) <= 10, {
    message: "Severity must be between 1 and 10"
  })
});

type ResultFormValues = z.infer<typeof resultSchema>;

export function ResultForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ResultFormValues>({ resolver: zodResolver(resultSchema) });
  const addResult = useResultStore((state) => state.addResult);
  const t = useLocaleStore((state) => state.t);
  const [attachments, setAttachments] = useState<string[]>([]);

  const onSubmit = handleSubmit(async (values) => {
    const now = new Date();
    addResult({
      id: uuid(),
      description: values.description,
      location: values.location,
      category: values.category,
      status: Number(values.severity) > 5 ? "open" : "closed",
      coordinates: [37.7749, -122.4194],
      createdAt: now.toISOString(),
      attachments
    });
    reset();
    setAttachments([]);
  });

  return (
    <form onSubmit={onSubmit} className="space-y-6" aria-label="inspection-result-form">
      <div>
        <label htmlFor="description" className="block font-medium">
          {t("form", "description")}
        </label>
        <textarea
          id="description"
          className="mt-1 w-full rounded border border-gray-300 p-3"
          rows={3}
          {...register("description")}
          aria-invalid={Boolean(errors.description)}
        />
        {errors.description && (
          <p role="alert" className="mt-1 text-sm text-red-600">
            {errors.description.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="location" className="block font-medium">
          {t("form", "location")}
        </label>
        <input
          id="location"
          className="mt-1 w-full rounded border border-gray-300 p-3"
          {...register("location")}
          aria-invalid={Boolean(errors.location)}
        />
        {errors.location && (
          <p role="alert" className="mt-1 text-sm text-red-600">
            {errors.location.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="category" className="block font-medium">
          {t("form", "category")}
        </label>
        <input
          id="category"
          className="mt-1 w-full rounded border border-gray-300 p-3"
          {...register("category")}
          aria-invalid={Boolean(errors.category)}
        />
        {errors.category && (
          <p role="alert" className="mt-1 text-sm text-red-600">
            {errors.category.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="severity" className="block font-medium">
          Severity (1-10)
        </label>
        <input
          id="severity"
          type="number"
          min={1}
          max={10}
          className="mt-1 w-full rounded border border-gray-300 p-3"
          {...register("severity")}
          aria-invalid={Boolean(errors.severity)}
        />
        {errors.severity && (
          <p role="alert" className="mt-1 text-sm text-red-600">
            {errors.severity.message}
          </p>
        )}
      </div>
      <FileDrop
        id="attachments"
        onFiles={(files) => {
          if (!files) {
            setAttachments([]);
            return;
          }
          setAttachments(Array.from(files).map((file) => file.name));
        }}
      />
      <div className="flex items-center justify-between">
        <Badge status={attachments.length > 0 ? "open" : "closed"} />
        <button
          type="submit"
          className="rounded bg-primary px-4 py-2 font-semibold text-primary-foreground"
          disabled={isSubmitting}
        >
          {t("form", "submit")}
        </button>
      </div>
    </form>
  );
}
