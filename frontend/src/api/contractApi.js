import axiosClient from "./axiosClient";

const contractApi = {
  getList: () => axiosClient.get("/contracts"),

  search: (data) => axiosClient.post("/contracts/search", data),

  getById: (id) => axiosClient.get(`/contracts/${id}`),

  create: (applicationId, data) =>
    axiosClient.post(`/contracts/${applicationId}`, data),
};

export default contractApi;