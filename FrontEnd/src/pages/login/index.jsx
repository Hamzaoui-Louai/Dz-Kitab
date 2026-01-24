import bg from "../../assets/bg-login.png";
import cover from "../../assets/form-image.png";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLogin } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 "),
});

const Login = () => {
  const navigate = useNavigate();
  const { mutate: loginUser, isLoading, isError, error } = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const onSubmit = (data) => {
    loginUser(data, {
      onSuccess: (response) => {
        console.log("✅ Backend response:", response.data);

        localStorage.setItem("token", response.data.token);

        navigate("/announcements");
      },
      onError: (error) => {
        console.error(
          "❌ Login failed:",
          error.response?.data?.message || error.message,
        );
        alert(error.response?.data?.message || "Login failed");
      },
    });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center  py-20"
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
        <div className="w-[50%] bg-white rounded-[30px] p-12 flex flex-col items-center justify-center text-center">
          <h1 className="text-3xl font-bold mb-8">Welcome back !!</h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-[90%]">
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 bg-[#5985E5] text-white py-2 rounded-xl"
            >
              <FcGoogle size={24} className="bg-white rounded-sm" />
              Continue with Google
            </button>

            <button
              type="button"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-white text-black py-2 rounded-xl border-2 border-gray-200"
            >
              <FaFacebookF size={24} color="#2C79EA" />
              Continue with Facebook
            </button>

            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 bg-white text-black py-2 rounded-xl border-2 border-gray-200"
            >
              <FaTwitter size={24} color="#4EA9DC" />
              Continue with Twitter
            </button>

            <p className="text-red-500 text-left h-[5px]">
              {errors.email?.message}
            </p>
            <input
              type="email"
              placeholder="Email"
              {...register("email")}
              className="w-full p-2 rounded-xl border-2 border-gray-200"
            />

            <p className="text-red-500 text-left h-[5px]">
              {errors.password?.message}
            </p>

            <input
              type="password"
              placeholder="Password"
              {...register("password")}
              className="w-full p-2 rounded-xl border-2 border-gray-200"
            />

            <button
              type="submit"
              className="w-full bg-[#3792DE] text-white py-2 rounded hover:bg-blue-700"
            >
              Log in
            </button>
          </form>

          <p className="mt-4 text-gray-600">Forgot password?</p>
          <div className="flex gap-1">
            <p className="text-gray-600">Don't have an account?</p>
            <Link to="/Signup" className="text-[#3792DE] underline">
              {" "}
              Signup
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center text-white p-12 bg-gradient-to-b from-black/40 via-black/20 to-black/40">
          <p className="text-4xl font-bold mb-6">Welcome back!!</p>
          <p className="text-2xl mb-4">Glad to see you again!</p>
          <p className="text-xl text-center">
            Pick up where you left off and dive back into your reading journey.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
