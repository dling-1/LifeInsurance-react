import { useQuery } from "@tanstack/react-query";
import productApi from "../api/productApi";

export function useProduct(id) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => productApi.getProductById(id).then((res) => res.data),
    enabled: !!id,
  });
}
