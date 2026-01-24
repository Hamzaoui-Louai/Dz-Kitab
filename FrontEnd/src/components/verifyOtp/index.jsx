import bg from "../../assets/bg-login.png";
import cover from "../../assets/form-image.png";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useVerifyEmailOtp } from "../../hooks/useAuth";
const VerifyOTP = () => {
  const [otp, setOtp] = useState(Array(8).fill(""));
  const location = useLocation();
  const navigate = useNavigate();
  const { mutate: verifyOtp, isLoading } = useVerifyEmailOtp();
  const email = location.state?.email;
  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 7) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };
  const handleVerify = () => {
    const otpCode = otp.join("");
    verifyOtp(
      { email, otp: otpCode },
      {
        onSuccess: (res) => {
          alert(res.data.message); // success message from backend
          window.location.href = "/login"; // redirect to login
        },
        onError: (err) => {
          alert(err.response?.data?.message || "OTP verification failed");
        },
      },
    );
  };
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div
        className="rounded-[30px] shadow-lg max-w-4xl w-full bg-[#F2F2F2]"
        style={{
          backgroundImage: `url(${cover})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="bg-[#F2F2F2] rounded-[30px] px-16 py-14 text-center">
          <h1 className="text-3xl font-bold mb-3">Check your email</h1>
          <p className="text-gray-600 mb-10">
            Enter the 6-digit code we sent to your email
          </p>

          <div className="flex justify-center gap-4 mb-8">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                className="w-14 h-14 text-center text-xl rounded-lg border-2 border-gray-400 bg-transparent outline-none focus:border-gray-700"
              />
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 text-gray-700 mb-10">
            <span className="text-xl">⏱</span>
            <p>
              Expires in <span className="font-bold">5:00</span>
            </p>
          </div>

          <button
            onClick={handleVerify}
            disabled={isLoading}
            className="w-full bg-[#7AC7D9] text-white py-3 rounded-xl text-lg font-semibold mb-6 hover:opacity-90"
          >
            Verify OTP
          </button>

          <p className="text-gray-400">
            Didn’t receive the code?{" "}
            <span className="text-[#2BB3DA] cursor-pointer font-medium">
              Resend
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyOTP;
