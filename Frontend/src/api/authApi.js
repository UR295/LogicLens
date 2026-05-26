import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/auth",
});

export const signupUser = async (data) => {
  const response = await API.post("/signup", data);

  return response.data;
};

export const loginUser = async (data) => {
  const response = await API.post("/login", data);

  return response.data;
};
