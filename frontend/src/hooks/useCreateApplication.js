import { useMutation } from "@tanstack/react-query";
import applicationApi from "../api/applicationApi";

export function useCreateApplication() {
  return useMutation({
    mutationFn: (data) => applicationApi.create(data),
  });
}