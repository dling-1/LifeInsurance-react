import { useMutation, useQueryClient } from "@tanstack/react-query";
import productApi from "../api/productApi";

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => productApi.deleteProduct(id),

    onSuccess: () => {
      // 商品一覧を再取得
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}
