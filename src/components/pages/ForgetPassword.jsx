import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AuthRightPanel from "../shared/Authrightpanel";
import PopupModal from "../shared/PopupModal";
import Header from "../shared/Header";
import {
  forgotPassword,
  resetPassowrd,
  resetPasswordOtp,
} from "@/services/auth";
import { showToast } from "@/store/utils/toast";
import { useLocation } from "react-router-dom";
import { ConditionItem } from "./SignUp";
import { validatePassword } from "@/store/utils/validation";

export default function Forgetpassword() {
  const [email, setEmail] = useState("");
  const [showCodeInputs, setShowCodeInputs] = useState(false);
  const [showResetFields, setShowResetFields] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const location = useLocation();
  const [passwordConditions, setPasswordConditions] = useState({});
  const registeredEmail = location?.state?.email || "";

  // Send OTP to email
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      showToast("error", "Please enter your email!");
      return;
    }

    try {
      setLoading(true);
      const res = await forgotPassword({ email });
      showToast("success", "OTP sent successfully!");
      setShowCodeInputs(true);
      console.log("OTP sent response:", res);
    } catch (error) {
      showToast("error", "User Not Found");
    } finally {
      setLoading(false);
    }
  };
  const maskEmail = (registeredEmail) => {
    if (!registeredEmail || !registeredEmail.includes("@"))
      return registeredEmail;
    const [name, domain] = registeredEmail.split("@");
    if (name.length <= 2) return `**@${domain}`;
    const visibleStart = name.slice(0, 2);
    const visibleEnd = name.slice(-1);
    const masked = `${visibleStart}${"*".repeat(
      name.length - 3
    )}${visibleEnd}@${domain}`;
    return masked;
  };
  //Handle OTP change
  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text").trim();
    if (!/^[0-9]{6}$/.test(paste)) return;

    const newOtp = paste.split("");
    setOtp(newOtp);
    const lastInput = document.getElementById("otp-5");
    lastInput?.focus();
  };
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };
  //Handle OTP verification
  const handleSubmitotp = async (e) => {
    e.preventDefault();
    const otpCode = otp.join("");

    if (otpCode.length !== 6) {
      showToast("error", "Please enter the full 6-digit code!");
      return;
    }

    try {
      setLoading(true);
      const res = await resetPasswordOtp({ email, otpCode });
      showToast("success", "OTP verified successfully!");
      setShowResetFields(true);
    } catch (error) {
      showToast("error", "Invalid or expired OTP!");
    } finally {
      setLoading(false);
    }
  };
  const handleResetPassword = async (e) => {
    e.preventDefault();
    const otpCode = otp.join("");

    if (!newPassword || !confirmPassword)
      return showToast("error", "Please fill both password fields!");

    try {
      setLoading(true);
      await resetPassowrd({ email, otpCode, newPassword, confirmPassword });
      showToast("success", "Password reset successfully!");
      setShowPopup(true);
    } catch (error) {
      showToast("error", error?.message || "Failed to reset password!");
    } finally {
      setLoading(false);
    }
  };
  const handleChangeOtp = (index, value) => {
    if (!/^[0-9]?$/.test(value)) return;

    const updated = [...otp];
    updated[index] = value;
    setOtp(updated);

    // move next
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    const { conditions } = validatePassword(value);
    setNewPassword(value);
    setPasswordConditions(conditions);
  };

  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen overflow-hidden transition-all duration-500">
      <div className="w-full md:w-1/2 flex flex-col px-6 sm:px-10 md:px-20 py-5 relative">
        <Header />
        <PopupModal isOpen={showPopup} onClose={() => setShowPopup(false)} />

        <div className="flex flex-col justify-start items-start w-full max-w-[431px] mx-auto">
          {!showCodeInputs && !showResetFields && (
            <>
              <div className="mb-6">
                <h2 className="text-[24px] md:text-[28px] font-bold mb-2">
                  Forgot Password
                </h2>
                <p className="text-sm ">
                  Please enter your email address. We’ll send you a code to
                  reset your password.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 w-full"
              >
                <div className="flex flex-col w-full gap-[9px]">
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-[47px] rounded-[15px] border focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div className="flex flex-col items-center gap-3 w-full max-w-[430px] mx-auto px-4 sm:px-0 mt-3">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-[55px]  text-[17px] rounded-[15px] hover:bg-gray-300 font-[SF Pro Display]"
                  >
                    {loading ? "Sending..." : "Send Code"}
                  </Button>
                  <div className="flex items-center gap-[5px] text-sm flex-wrap">
                    <p className="leading-none">
                      Already have Password{" "}
                      <a href="/login" className="text-purple-400  underline">
                        Login
                      </a>
                    </p>
                  </div>
                </div>
              </form>
            </>
          )}

          {showCodeInputs && !showResetFields && (
            <>
              <div className="mb-6">
                <h2 className="text-[24px] md:text-[28px] font-bold mb-2">
                  Verify Code
                </h2>
                <p className="text-sm">
                  Enter the code that we sent to your email
                  <span className="text-purple-400 font-medium">
                    {maskEmail(registeredEmail)}
                  </span>
                  to reset your password.
                </p>
              </div>

              <div className="flex justify-center flex-wrap  sm:gap-[25px] mt-4 w-full max-w-[430px] mx-auto">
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
                    className="w-[45px] h-[50px] text-center text-[18px] rounded-[10px] border text-white 
                    focus:ring-2 focus:ring-purple-500"
                  />
                ))}
              </div>

              <Button
                onClick={handleSubmitotp}
                disabled={loading}
                className="w-full h-[57px] text-[17px] rounded-[15px] hover:bg-gray-300 mt-6 font-[SF Pro Display]"
              >
                {loading ? "Verifying..." : "Verify"}
              </Button>
            </>
          )}
          {showResetFields && (
            <>
              <div className="mb-6">
                <h2 className="text-[24px] md:text-[28px] font-bold mb-2">
                  Reset Password
                </h2>
                <p className="text-sm">
                  Enter your new password below to reset your account.
                </p>
              </div>

              <form className="flex flex-col gap-4 w-full max-h-[80vh] pr-2">
                <div className="relative flex flex-col w-full gap-[9px]">
                  <label className=" text-sm font-medium">New Password</label>
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => handlePasswordChange(e)}
                    className="w-full h-[47px] rounded-[15px] "
                  />
                  {newPassword && (
                    <div className="mt-2 text-sm space-y-1">
                      <ConditionItem
                        valid={passwordConditions.length}
                        text="At least 8 characters"
                      />
                      <ConditionItem
                        valid={passwordConditions.uppercase}
                        text="At least one capital letter"
                      />
                      <ConditionItem
                        valid={passwordConditions.lowercase}
                        text="At least one small letter"
                      />
                      <ConditionItem
                        valid={passwordConditions.numberOrSymbol}
                        text="Contain a number or symbol"
                      />
                    </div>
                  )}
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-11 cursor-pointer text-gray-400"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </span>
                </div>
                <div className="relative flex flex-col w-full gap-[9px]">
                  <label className="text-sm font-medium">
                    Confirm Password
                  </label>
                  <Input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full h-[47px] rounded-[15px] border"
                  />
                  <span
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-11 cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </span>
                </div>

                <div className="flex flex-col items-center gap-3 w-full max-w-[430px] mx-auto px-4 sm:px-0 mt-4">
                  <Button
                    type="button"
                    className="w-full h-[50px] sm:h-[55px] md:h-[57px] text-[16px] sm:text-[17px] md:text-[18px] tracking-[0.03em] text-center leading-[100%] rounded-[15px] hover:bg-gray-300 mt-2 font-[SF Pro Display]"
                    onClick={handleResetPassword}
                  >
                    Reset Password
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
      <AuthRightPanel />
    </div>
  );
}
