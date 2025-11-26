import axios from "axios";
import { User, UserPagination } from "@/types/userInterface";

export const fetchUsers = async (page: number): Promise<UserPagination> => {
  const response = await axios.get(`https://reqres.in/api/users?page=${page}`, {
    headers: {
      "x-api-key": "reqres-free-v1",
    },
  });
  const rolesUser = response.data.data.map((user: User) => ({
    // Simulacion de roles de usuario
    ...user,
    role: Math.random() > 0.5 ? "admin" : "user",
  }));

  return { ...response.data, data: rolesUser };
};
