"use client";

import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  flexRender,
  ColumnDef,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";

interface SimpleTableProps<T> {
  data: T[];
  columns?: ColumnDef<T>[];
  isLoading?: boolean;
  totalPages?: number;
  page?: number;
  setPage?: (page: number) => void;
  showSearch?: boolean;
  enableSelection?: boolean;
}

export const SimpleTable = <T,>({
  data,
  columns,
  isLoading = false,
  totalPages = 1,
  page = 1,
  setPage,
  showSearch = true,
  enableSelection = false,
}: SimpleTableProps<T>) => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [rowSelection, setRowSelection] = useState({});

  const resolvedColumns = useMemo<ColumnDef<T>[]>(() => {
    const fallback = (() => {
      if (!data || data.length === 0) return [];
      const first = data[0] as Record<string, unknown>;
      return Object.keys(first).map((key) => ({
        accessorKey: key,
        header: key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      })) as ColumnDef<T>[];
    })();

    const base = columns && columns.length ? columns : fallback;
    const hasSelect = base.some(
      (col: any) => col && "id" in col && col.id === "select"
    );

    const selectColumn: ColumnDef<T> = {
      id: "select",
      header: ({ table }) => (
        <input
          type="checkbox"
          checked={table.getIsAllRowsSelected()}
          onChange={table.getToggleAllRowsSelectedHandler()}
        />
      ),
      cell: ({ row }) => (
        <input
          type="checkbox"
          checked={row.getIsSelected()}
          onChange={row.getToggleSelectedHandler()}
        />
      ),
    };

    return enableSelection && !hasSelect ? [selectColumn, ...base] : base;
  }, [columns, data, enableSelection]);

  const table = useReactTable<T>({
    data,
    columns: resolvedColumns,
    state: {
      globalFilter,
      rowSelection,
    },
    onGlobalFilterChange: setGlobalFilter,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(), // Necesario para el buscador
    manualPagination: !!setPage, // Paginacion Manual
  });

  const selectedCount = Object.keys(rowSelection).length;

  return (
    <div className="space-y-4">
      {/* Controles Superiores: Buscador y Acciones Masivas */}
      <div className="flex justify-between items-center">
        {showSearch && (
          <input
            value={globalFilter ?? ""}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Buscar..."
            className="p-2 border rounded w-64"
          />
        )}

        {selectedCount > 0 && (
          <button
            onClick={() => alert(`Eliminando ${selectedCount} elementos...`)}
            className="bg-red-500 text-white px-4 py-2 rounded text-sm hover:bg-red-600"
          >
            Eliminar seleccionados ({selectedCount})
          </button>
        )}
      </div>

      {/* Tabla */}
      <div className="border rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {isLoading ? (
              <tr>
                <td
                  colSpan={resolvedColumns.length}
                  className="p-4 text-center"
                >
                  Cargando datos...
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Controles de Paginación */}
      {setPage && (
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={() => setPage(Math.max(page - 1, 1))}
            disabled={page === 1 || isLoading}
            className="px-4 py-2 border rounded disabled:opacity-50"
          >
            Anterior
          </button>
          <span>
            Página {page} de {totalPages}
          </span>
          <button
            onClick={() => setPage(Math.min(page + 1, totalPages))}
            disabled={page === totalPages || isLoading}
            className="px-4 py-2 border rounded disabled:opacity-50"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
};
