import axios from "axios";

const api = axios.create({
  baseURL: "http://10.110.12.21:3000", // se for usar no celular: trocar por IP da máquina
});

export default api;
