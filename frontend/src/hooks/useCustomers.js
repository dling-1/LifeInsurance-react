import { useQuery } from "@tanstack/react-query";
import customerApi from "../api/customerApi";

export function useCustomers(search, page) {
  const hasSearch =
    search && Object.values(search).some((v) => v !== "" && v != null);

  return useQuery({
    queryKey: ["customers", hasSearch ? search : "list", page],

    queryFn: async () => {
      if (hasSearch) {
        // 🔍 検索あり
        const res = await customerApi.searchCustomers({
          ...search,
          page,
          size: 5,
        });
        return res.data;
      } else {
        // 📋 一覧
        const res = await customerApi.getCustomers({
          page,
          size: 5,
        });
        return res.data;
      }
    },

    keepPreviousData: true,
  });
}
