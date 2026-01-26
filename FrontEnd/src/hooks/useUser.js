import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    fetchUserPfp,
    fetchUserInfo,
} from "../api/userApi";

export const useUserPfp = () => {
    return useQuery({
        queryKey: ["userPfp"],
        queryFn: fetchUserPfp,
    });
};

export const useUserInfo = () => {
    return useQuery({
        queryKey: ["userInfo"],
        queryFn: fetchUserInfo,
    });
};