import { useMutation } from "@tanstack/react-query";
import applicationApi from "../api/applicationApi";

export function useUpdateApplication() {
  return useMutation({
    mutationFn: (data) =>
      applicationApi.update(data.applicationId, data),
  });
}