import { useQuery } from "@tanstack/react-query";
import applicationApi from "../api/applicationApi";

export function useApplication(id) {
  return useQuery({
    // `useDeleteApplication` 側で ["applications"] を invalidate しているため、
    // id 取得も ["applications", id] で揃えておく
    queryKey: ["applications", id],
    queryFn: () => applicationApi.getById(id).then((res) => res.data),
    enabled: !!id,
  });
}

