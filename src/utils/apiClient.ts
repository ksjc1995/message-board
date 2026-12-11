import { ApisauceConfig, ApisauceInstance, create } from "apisauce";

let apiClient: ApisauceInstance;

const config: ApisauceConfig = {
  baseURL: import.meta.env.REACT_APP_API_BASE_URL,
  headers: {
    Authorization: import.meta.env.REACT_APP_API_TOKEN,
    "Content-Type": "application/json",
  },
};

export const getApiClient = (): ApisauceInstance => apiClient;

export const createApiClient = (): ApisauceInstance => {
  apiClient = create(config);
  return apiClient;
};
