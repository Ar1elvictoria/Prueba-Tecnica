import axios from "axios";

export const serviceLogin = async (email: string, password: string) => {
  try {
    const response = await axios.post(
      "https://reqres.in/api/login",
      {
        email,
        password,
      },
      {
        headers: {
          "x-api-key": "reqres-free-v1",
        },
      }
    );
    return response.data;
  } catch (error) {}
};
