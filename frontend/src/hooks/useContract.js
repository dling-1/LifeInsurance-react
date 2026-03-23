import { useQuery } from "@tanstack/react-query";
import contractApi from "../api/contractApi";

export function useContract(id) {
  return useQuery({
    queryKey: ["contract", id],
    queryFn: async () => {
      try {
        const res = await contractApi.getById(id);
        return res.data;
      } catch (error) {
        throw error.response;
      }
    },
    enabled: !!id,
  });
}