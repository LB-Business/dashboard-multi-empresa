import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { businessesService } from "@/services/businesses.service";

export function useBusinessType() {
  const { user } = useAuth();
  const { data, isLoading } = useQuery({
    queryKey: ["my-business", user?.businessId || user?.id],
    queryFn: businessesService.getMyBusiness,
    enabled: !!user && user.role !== "SUPER_ADMIN",
  });
  const type = data?.businessType || user?.businessType || user?.business?.businessType || "";
  return { businessType: type.trim().toLowerCase(), isLoading };
}
