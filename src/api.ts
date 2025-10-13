import axios from "axios";

axios.defaults.baseURL = "http://localhost:4000/api";
axios.defaults.withCredentials = true;

export const api = {
  login: (data: { email: string; password: string }) =>
    axios.post("/login", data),

  getRecords: () => axios.get("/records"),

  createRecord: (data: { title: string; priority: string }) =>
    axios.post("/records", data),
};
