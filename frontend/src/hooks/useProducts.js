import { useQuery } from "@tanstack/react-query";
import productApi from "../api/productApi";

export function useProducts(search, page) {
  const hasSearch =
    search && Object.values(search).some((v) => v !== "" && v != null);

  return useQuery({
    queryKey: ["products", hasSearch ? search : "list", page],

    queryFn: async () => {
      if (hasSearch) {
        // 検索あり
        const res = await productApi.searchProducts({
          ...search,
          page,
          size: 5,
        });

        return res.data;
      } else {
        //  商品一覧
        const res = await productApi.getProducts({
          page,
          size: 5,
        });

        return res.data;
      }
    },

    keepPreviousData: true,
  });
}
