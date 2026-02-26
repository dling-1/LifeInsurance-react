import axiosClient from "./axiosClient";
// credentials は、loginId と loginPass を含むオブジェクト
export async function login(credentials) {
  const res = await axiosClient.post("/auth/login", credentials);
  return res.data;
}
export async function logout() {
  await axiosClient.post("/auth/logout");
}
export async function fetchMe() {
  const res = await axiosClient.get("/auth/me");
  return res.data;
}
