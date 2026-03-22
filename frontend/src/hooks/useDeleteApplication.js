import { useMutation, useQueryClient } from "@tanstack/react-query";
import applicationApi from "../api/applicationApi";

export function useDeleteApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => applicationApi.delete(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    },
  });
}