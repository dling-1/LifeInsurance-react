import { useMutation, useQueryClient } from "@tanstack/react-query";
import customerApi from "../api/customerApi";

export function useDeleteCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => customerApi.deleteCustomer(id),

    onSuccess: () => {
      // 刷新 customers 列表
      queryClient.invalidateQueries({ queryKey: ["customers"] });
    },
  });
}
