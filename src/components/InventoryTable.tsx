"use client";

import { useMemo } from "react";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable
} from "@tanstack/react-table";
import { InventoryRecord } from "../lib/db";
import { useLocaleStore } from "../stores/useLocaleStore";
import { Badge } from "./Badge";

interface InventoryTableProps {
  inventory: InventoryRecord[];
}

export function InventoryTable({ inventory }: InventoryTableProps) {
  const t = useLocaleStore((state) => state.t);
  const columns = useMemo<ColumnDef<InventoryRecord>[]>(
    () => [
      {
        header: t("inventory", "building"),
        accessorKey: "building"
      },
      {
        header: t("inventory", "count"),
        accessorKey: "count"
      },
      {
        header: t("inventory", "status"),
        cell: (info) => <Badge status={info.row.original.status} />
      }
    ],
    [t]
  );

  const table = useReactTable({
    data: inventory,
    columns,
    getCoreRowModel: getCoreRowModel()
  });

  return (
    <div className="overflow-x-auto" role="region" aria-labelledby="inventory-heading">
      <h2 id="inventory-heading" className="mb-2 text-lg font-semibold">
        {t("inventory", "heading")}
      </h2>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  scope="col"
                  className="px-4 py-3 text-left text-sm font-semibold text-gray-700"
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-gray-200">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="odd:bg-white even:bg-gray-50">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-4 py-3 text-sm text-gray-900">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
