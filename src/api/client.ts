import axios from "axios";
import { API_BASE } from "../constants/api-base";

const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 120000,
});

//apiClient.interceptors.request.use(authInterceptor);

export default apiClient;
