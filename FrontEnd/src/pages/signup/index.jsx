import bg from "../../assets/bg-login.png";
import cover from "../../assets/form-image.png";
import { FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignUp } from "../../hooks/useAuth";

const signUpSchema = z
  .object({
    fullName: z.string().min(1, "Full name is required"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
    terms: z.literal(true, {
      errorMap: () => ({ message: "You must accept the terms" }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const SignUp = () => {
  const {
    mutate: signUpUser,
    isLoading,
    isError,
    error,
    isSuccess,
  } = useSignUp();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signUpSchema),
    mode: "onChange",
  });

  const navigate = useNavigate();

  const onSubmit = (data) => {
    signUpUser(data, {
      onSuccess: (response) => {
        console.log("Signup successful:", response.data);
        navigate("/verifyotp", { state: { email: data.email } });
      },
      onError: (err) => {
        console.error(
          "Signup failed:",
          err.response?.data?.message || err.message,
        );
        alert(err.response?.data?.message || "Signup failed");
      },
    });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center py-30"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div
        className="flex rounded-[30px] overflow-hidden shadow-lg max-w-5xl w-full"
        style={{
          backgroundImage: `url(${cover})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="w-[48%] flex flex-col justify-center items-center text-white p-12 bg-gradient-to-b from-black/40 via-black/20 to-black/40">
          <p className="text-4xl font-bold mb-6">Welcome abroad</p>
          <p className="text-xl text-center">
            Join a growing community of readers and share the books that shaped
            you. Your literary journey begins today.
          </p>
        </div>

        <div className="w-[52%] bg-white drop-shadow-[0_0_10px_rgba(255,255,255,0.4)] rounded-[30px] p-12 flex flex-col items-center justify-center">
          <h1 className="text-3xl font-bold mb-8">Create Account</h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
            <input
              type="text"
              placeholder="Full name"
              {...register("fullName")}
              className="w-full p-2 rounded-xl border-2 border-gray-200"
            />
            <p className="text-red-500 text-sm h-[16px]">
              {errors.fullName?.message}
            </p>

            <input
              type="email"
              placeholder="Email"
              {...register("email")}
              className="w-full p-2 rounded-xl border-2 border-gray-200"
            />
            <p className="text-red-500 text-sm h-[16px]">
              {errors.email?.message}
            </p>

            <input
              type="password"
              placeholder="Password"
              {...register("password")}
              className="w-full p-2 rounded-xl border-2 border-gray-200"
            />
            <p className="text-red-500 text-sm h-[16px]">
              {errors.password?.message}
            </p>

            <input
              type="password"
              placeholder="Confirm password"
              {...register("confirmPassword")}
              className="w-full p-2 rounded-xl border-2 border-gray-200"
            />
            <p className="text-red-500 text-sm h-[16px]">
              {errors.confirmPassword?.message}
            </p>

            <label className="flex items-center gap-2">
              <input type="checkbox" {...register("terms")} />
              <span className="text-gray-600 text-sm">
                I have read and agreed to the Terms of Service and Privacy
                Policy
              </span>
            </label>
            <p className="text-red-500 text-sm h-[16px]">
              {errors.terms?.message}
            </p>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#3BADCD] text-white py-2 rounded hover:bg-blue-700"
            >
              {isLoading ? "Creating account..." : "Create Account"}
            </button>
            {isError && (
              <p className="text-red-500 text-center">
                {error?.response?.data?.message || "Something went wrong"}
              </p>
            )}
            {isSuccess && (
              <p className="text-green-600 text-center">
                Account created! Check your email 📧
              </p>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                className="w-full flex items-center text-sm justify-center gap-2 bg-[#5985E5] text-white py-2 px-1 rounded-xl"
              >
                <FcGoogle size={24} className="bg-white rounded-sm" />
                Continue with Google
              </button>

              <button
                type="button"
                className="w-full text-sm flex items-center justify-center gap-2 bg-white text-black py-2 px-1 rounded-xl border-2 border-gray-200"
              >
                <FaFacebookF size={24} color="#2C79EA" />
                Continue with Facebook
              </button>
            </div>
          </form>

          <div className="flex gap-1 mt-2">
            <p className="text-gray-600">Already have an account?</p>
            <Link to="/login" className="text-[#3792DE] underline">
              {" "}
              Log In{" "}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
