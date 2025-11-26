import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "@/services/user.service";
import { useState } from "react";

export const useUsers = () => {
  const [page, setPage] = useState(1);

  const query = useQuery({
    queryKey: ["users", page], // La clave incluye la página para refetchear al cambiar
    queryFn: () => fetchUsers(page),
    placeholderData: (previousData) => previousData, // Mantiene los datos viejos mientras cargan los nuevos
  });

  return {
    ...query,
    page,
    setPage,
  };
};
