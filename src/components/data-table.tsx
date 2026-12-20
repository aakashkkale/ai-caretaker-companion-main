import type { ReactNode, Key } from "react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export interface DataTableColumn<T> {
  header: string;
  accessor?: keyof T;
  align?: "left" | "center" | "right";
  className?: string;
  render?: (row: T, index: number) => ReactNode;
}

interface DataTableProps<T> {
  title: string;
  description?: string;
  badge?: string;
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey?: (row: T, index: number) => Key;
  note?: ReactNode;
}

export function DataTable<T>({
  title,
  description,
  badge,
  columns,
  rows,
  rowKey,
  note,
}: DataTableProps<T>) {
  const alignment = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
<Card className="rounded-lg border border-border bg-card shadow-sm">

      {/* Table Heading */}
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CardTitle className="font-display text-xl font-semibold text-primary md:text-2xl">
            {title}
          </CardTitle>

          {badge && (
            <Badge variant="secondary">
              {badge}
            </Badge>
          )}
        </div>

        {description && (
          <CardDescription className="text-[13px] leading-relaxed">
            {description}
          </CardDescription>
        )}
      </CardHeader>

      <CardContent className="pt-2">

        {/* Responsive Table */}
        <div className="overflow-x-auto rounded-md border border-border">
          <table className="w-full min-w-[700px] border-collapse text-[13px]">

            {/* Header */}
            <thead className="bg-forest text-primary-foreground">
              <tr>
                {columns.map((column, index) => (
                  <th
                    key={`${column.header}-${index}`}
                    className={`px-4 py-4 font-semibold ${
                      alignment[column.align || "left"]
                    } ${column.className || ""}`}
                  >
                    {column.header}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {rows.length > 0 ? (
                rows.map((row, rowIndex) => (
                  <tr
                    key={rowKey ? rowKey(row, rowIndex) : rowIndex}
                    className={`border-t border-border transition-colors hover:bg-secondary/60 ${
                      rowIndex % 2 === 0
                        ? "bg-card"
                        : "bg-secondary/30"
                    }`}
                  >
                    {columns.map((column, columnIndex) => (
                      <td
                        key={`${column.header}-${columnIndex}`}
                        className={`px-4 py-4 leading-relaxed ${
                          alignment[column.align || "left"]
                        } ${column.className || ""}`}
                      >
                        {column.render
                          ? column.render(row, rowIndex)
                          : column.accessor
                            ? String(row[column.accessor] ?? "—")
                            : "—"}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-4 py-10 text-center text-muted-foreground"
                  >
                    No records available.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

        {/* Optional Note */}
        {note && (
          <>
            <Separator className="my-5" />
            <div className="text-[12px] leading-relaxed text-muted-foreground">
              {note}
            </div>
          </>
        )}

      </CardContent>
    </Card>
  );
}