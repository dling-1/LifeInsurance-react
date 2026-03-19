import axiosClient from "./axiosClient";

const applicationApi = {
  getList: () => axiosClient.get("/applications"),

  getById: (id) => axiosClient.get(`/applications/${id}`),

  search: (data) => axiosClient.post("/applications/search", data),

  create: (data) => axiosClient.post("/applications", data),

  update: (id, data) => axiosClient.put(`/applications/${id}`, data),

  delete: (id) => axiosClient.delete(`/applications/${id}`),
};

export default applicationApi;
