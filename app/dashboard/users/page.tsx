"use client";

import { useUsers } from "@/hooks/useUser";
import { SimpleTable } from "@/components/simpleTable";
import { useMemo } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { User } from "@/types/userInterface";

export default function UsersPage() {
  const { data, isLoading, isError, page, setPage } = useUsers();

  const columns = useMemo<ColumnDef<User>[]>(
    () => [
      {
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
      },
      {
        accessorKey: "avatar",
        header: "Avatar",
        cell: (info) => (
          <img
            src={info.getValue() as string}
            alt="avatar"
            className="w-10 h-10 rounded-full"
          />
        ),
      },
      {
        accessorFn: (row) => `${row.first_name} ${row.last_name}`,
        id: "fullName",
        header: "Nombre Completo",
      },
      {
        accessorKey: "email",
        header: "Email",
      },
      {
        accessorKey: "role",
        header: "Rol",
        cell: (info) => (
          <span
            className={`px-2 py-1 rounded text-xs ${
              info.getValue() === "admin"
                ? "bg-purple-100 text-purple-800"
                : "bg-gray-100 text-gray-800"
            }`}
          >
            {info.getValue() as string}
          </span>
        ),
      },
    ],
    []
  );

  if (isError)
    return <div className="p-8 text-red-500">Error al cargar usuarios</div>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Gestión de Usuarios</h1>
      <SimpleTable
        data={data?.data || []}
        columns={columns}
        isLoading={isLoading}
        totalPages={data?.total_pages || 1}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}
