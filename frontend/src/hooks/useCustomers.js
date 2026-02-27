import { useQuery } from "@tanstack/react-query";
import { getCustomers } from "../api/customerApi";

export function useCustomers(search, page) {
  return useQuery({
    queryKey: ["customers", search, page],
    queryFn: () =>
      getCustomers({ ...search, page, size: 5 }).then((res) => res.data),
    keepPreviousData: true,
  });
}
