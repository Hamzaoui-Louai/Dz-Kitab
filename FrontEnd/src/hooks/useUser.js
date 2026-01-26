import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    fetchUserPfp,
} from "../api/userApi";

export const useUserPfp = () => {
    return useQuery({
        queryKey: ["userPfp"],
        queryFn: fetchUserPfp,
    });
};