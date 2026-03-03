import { useQuery } from "@tanstack/react-query";
import customerApi from "../api/customerApi";

export function useCustomer(id) {
  return useQuery({
    queryKey: ["customer", id],
    queryFn: () => customerApi.getCustomerById(id).then((res) => res.data),
    enabled: !!id,
  });
}
