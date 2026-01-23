
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { login, signUp, logout, getCurrentUser } from "../api/auth.api";


export const useSignUp = () =>
  useMutation({
    mutationFn: signUp,
  });


export const useLogin = () =>
  useMutation({
    mutationFn: login,
  });


export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.clear(); 
    },
  });
};


export const useCurrentUser = () =>
  useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    staleTime: 1000 * 60 * 5, 
    retry: false,
  });
