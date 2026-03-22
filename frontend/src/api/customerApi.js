import axiosClient from "./axiosClient";

const customerApi = {
  getCustomers: (params) => axiosClient.get("/customers", { params }),

  searchCustomers: (params) => axiosClient.get("/customers/search", { params }),
  
  getCustomerById: (id) => axiosClient.get(`/customers/${id}`),

  createCustomer: (data) => axiosClient.post("/customers", data),

  updateCustomer: (id, data) => axiosClient.put(`/customers/${id}`, data),

  deleteCustomer: (id) => axiosClient.delete(`/customers/${id}`),
};

export default customerApi;
