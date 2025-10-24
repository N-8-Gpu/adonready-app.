"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const assignmentSchema = z.object({
  crew: z.string().min(1, "Crew is required"),
  task: z.string().min(5, "Task must be descriptive"),
  eta: z.string().min(1, "ETA is required")
});

type AssignmentValues = z.infer<typeof assignmentSchema>;

type Assignment = AssignmentValues & { id: number };

export default function OpsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<AssignmentValues>({ resolver: zodResolver(assignmentSchema) });

  const onSubmit = handleSubmit((values) => {
    setAssignments((current) => [{ id: Date.now(), ...values }, ...current]);
    reset();
  });

  return (
    <section className="space-y-6">
      <div className="rounded border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Dispatch a crew</h2>
        <form onSubmit={onSubmit} className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="md:col-span-1">
            <label htmlFor="crew" className="block text-sm font-medium">
              Crew
            </label>
            <input
              id="crew"
              className="mt-1 w-full rounded border border-gray-300 p-2"
              {...register("crew")}
              aria-invalid={Boolean(errors.crew)}
            />
            {errors.crew && (
              <p role="alert" className="text-xs text-red-600">
                {errors.crew.message}
              </p>
            )}
          </div>
          <div className="md:col-span-1">
            <label htmlFor="task" className="block text-sm font-medium">
              Task
            </label>
            <input
              id="task"
              className="mt-1 w-full rounded border border-gray-300 p-2"
              {...register("task")}
              aria-invalid={Boolean(errors.task)}
            />
            {errors.task && (
              <p role="alert" className="text-xs text-red-600">
                {errors.task.message}
              </p>
            )}
          </div>
          <div className="md:col-span-1">
            <label htmlFor="eta" className="block text-sm font-medium">
              ETA
            </label>
            <input
              id="eta"
              className="mt-1 w-full rounded border border-gray-300 p-2"
              {...register("eta")}
              aria-invalid={Boolean(errors.eta)}
            />
            {errors.eta && (
              <p role="alert" className="text-xs text-red-600">
                {errors.eta.message}
              </p>
            )}
          </div>
          <div className="md:col-span-3 flex justify-end">
            <button
              type="submit"
              className="rounded bg-primary px-4 py-2 font-semibold text-primary-foreground"
            >
              Schedule crew
            </button>
          </div>
        </form>
      </div>
      <div className="space-y-3">
        <h3 className="text-base font-semibold">Active assignments</h3>
        <ul className="space-y-2">
          {assignments.map((assignment) => (
            <li key={assignment.id} className="rounded border border-gray-200 bg-white p-4 shadow-sm">
              <p className="font-medium">{assignment.task}</p>
              <p className="text-sm text-gray-600">
                Crew {assignment.crew} · ETA {assignment.eta}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
