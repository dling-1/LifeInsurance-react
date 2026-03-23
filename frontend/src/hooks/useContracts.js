import { useQuery } from "@tanstack/react-query";
import contractApi from "../api/contractApi";

export function useContracts(search) {
  const hasSearch =
    search && Object.values(search).some((v) => v !== "" && v != null);

  return useQuery({
    queryKey: ["contracts", hasSearch ? search : "list"],

    queryFn: async () => {
      try {
        if (hasSearch) {
          const res = await contractApi.search(search);
          return res.data;
        }

        const res = await contractApi.getList();
        return res.data;
      } catch (error) {
        throw error.response;
      }
    },
  });
}