import { useQuery } from "@tanstack/react-query";
import applicationApi from "../api/applicationApi";

export function useApplications(search) {
  return useQuery({
    queryKey: ["applications", search],

    queryFn: async () => {
      if (search) {
        const res = await applicationApi.search(search);
        return res.data;
      }

      const res = await applicationApi.getList();
      return res.data;
    },
  });
}
