import { useMutation } from "@tanstack/react-query";
import contractApi from "../api/contractApi";

export function useCreateContract() {
  return useMutation({
    mutationFn: ({ applicationId, data }) =>
      contractApi.create(applicationId, data),

    onError: (error) => {
      throw error.response;
    },
  });
}