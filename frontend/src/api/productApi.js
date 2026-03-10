import axiosClient from "./axiosClient";
const productApi = {
  /* 商品一覧 */
  getProducts: (params) => axiosClient.get("/products", { params }),

  /* 商品検索 */
  searchProducts: (params) => axiosClient.get("/products/search", { params }),

  /* 商品詳細 */
  getProductById: (id) => axiosClient.get(`/products/${id}`),

  /* 商品登録 */
  createProduct: (data) => axiosClient.post("/products", data),

  /* 商品更新 */
  updateProduct: (id, data) => axiosClient.put(`/products/${id}`, data),

  /* 商品削除 */
  deleteProduct: (id) => axiosClient.delete(`/products/${id}`),
};

export default productApi;