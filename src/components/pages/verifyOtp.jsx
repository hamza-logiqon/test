import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AuthRightPanel from "../shared/Authrightpanel";
import Header from "../shared/Header";
import { resendOtp, verifyOtp } from "@/services/auth";
import { showToast } from "@/store/utils/toast";
import Loader from "@/store/utils/Loader";

export default function VerifyOtp() {
  const location = useLocation();
  const email = location?.state?.email || "";

  const navigate = useNavigate();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(59);
  const [resendDisabled, setResendDisabled] = useState(true);

  useEffect(() => {
    let countdown;
    if (resendDisabled && timer > 0) {
      countdown = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setResendDisabled(false);
    }
    return () => clearInterval(countdown);
  }, [resendDisabled, timer]);

  const handleResendCode = async () => {
    setResendDisabled(true);
    setTimer(60);
    try {
      setLoading(true);
      await resendOtp({ email });
      showToast("success", "OTP resent successfully!");
      setLoading(false);
    } catch (error) {
      setLoading(false);
      showToast("error", "Failed to resend code!");
      setResendDisabled(false);
    }
  };
  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text").trim();
    if (!/^[0-9]{6}$/.test(paste)) return;

    const newOtp = paste.split("");
    setOtp(newOtp);
    const lastInput = document.getElementById("otp-5");
    lastInput?.focus();
  };

  const handleChangeOtp = (index, value) => {
    if (!/^[0-9]?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };
  const maskEmail = (email) => {
    if (!email || !email.includes("@")) return email;
    const [name, domain] = email.split("@");
    if (name.length <= 2) return `**@${domain}`;
    const visibleStart = name.slice(0, 2);
    const visibleEnd = name.slice(-1);
    const masked = `${visibleStart}${"*".repeat(
      name.length - 3
    )}${visibleEnd}@${domain}`;
    return masked;
  };

  // verify otp
  const handleSubmit = async (e) => {
    e.preventDefault();
    const otpCode = otp.join("");

    if (otpCode.length !== 6) {
      showToast("error", "Please enter the full 6-digit code!");
      return;
    }

    if (!email) {
      showToast("error", "Email missing! Please sign up again.");
      return;
    }

    setLoading(true);
    try {
      const res = await verifyOtp({ email, otpCode: otpCode });
      showToast("success", "OTP verified successfully!");
      navigate("/login");
    } catch (error) {
      showToast("error", "Invalid or expired OTP!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen overflow-hidden">
      {loading && <Loader />}
      <div className="w-full md:w-1/2 flex flex-col px-6 sm:px-10 md:px-20 py-5 relative">
        <div className="flex flex-col items-start gap-[30px] mb-6">
          <Header />
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col justify-start items-start w-full max-w-[431px] mx-auto"
        >
          <div className="mb-6">
            <h2 className="text-[22px] md:text-[28px] font-bold mb-2">
              Verify Code
            </h2>
            <p className="text-[16px] md:text-[20px] text-gray-400">
              We’ve sent a 6-digit verification code to your email
              <span className="text-purple-400 font-medium">
                {" "}
                {maskEmail(email)}
              </span>
              . Please enter it below to continue
            </p>
          </div>
          <div className="flex justify-center gap-3 sm:gap-[25px] mt-4 w-full mx-auto">
            {otp.map((value, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength="1"
                value={value}
                onChange={(e) => handleChangeOtp(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={index === 0 ? handlePaste : null}
                className="w-11 h-[50px] text-center text-[18px] rounded-[10px] border text-white focus:ring-2 focus:ring-purple-500"
              />
            ))}
          </div>

          <div className="flex flex-col items-center gap-3 w-full mt-6">
            <Button
              type="submit"
              disabled={loading}
              className="w-full h-[57px] text-[17px] rounded-[15px] mt-6"
            >
              {loading ? "Verifying..." : "Verify"}
            </Button>
          </div>

          <div className="flex flex-col items-center w-full mt-3">
            <p className="text-white text-[20px] md:text-[25px] mt-2">
              {`00:${timer.toString().padStart(2, "0")}`}
            </p>
            <p className="text-gray-400 text-[17px] md:text-[21px] mt-2">
              Didn’t receive code?
              <a
                onClick={!resendDisabled ? handleResendCode : null}
                className={`ml-1 cursor-pointer ${
                  resendDisabled
                    ? "text-gray-500 cursor-not-allowed"
                    : "text-purple-400 underline"
                }`}
              >
                Resend
              </a>
            </p>
          </div>
        </form>
      </div>
      <AuthRightPanel />
    </div>
  );
}
