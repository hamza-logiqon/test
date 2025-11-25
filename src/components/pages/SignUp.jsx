import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AuthRightPanel from "../shared/Authrightpanel";
import Header from "../shared/Header";
import { validateForm, validatePassword } from "@/store/utils/validation";
import { showToast } from "@/store/utils/toast";
import { checkUsername, signup } from "@/services/auth";
import { useNavigate } from "react-router-dom";
import Loader from "@/store/utils/Loader";

export default function SignupPage() {
  const initialData = {
    name: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  };

  const [formData, setFormData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [loadingUsername, setLoadingUsername] = useState(false);
  const [isUsernameAvailable, setIsUsernameAvailable] = useState(null);
  const [validation, setValidation] = useState({});
  const [passwordMatchError, setPasswordMatchError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordConditions, setPasswordConditions] = useState({});
  const [agreePolicy, setAgreePolicy] = useState(false);
  const navigate = useNavigate();
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  useEffect(() => {
    if (!formData.username.trim()) {
      setIsUsernameAvailable(null);
      return;
    }
    const delay = setTimeout(async () => {
      try {
        setLoadingUsername(true);
        const res = await checkUsername(formData.username);
        const data = res.data;
        setIsUsernameAvailable(data.success);
      } catch {
        setIsUsernameAvailable(false);
      } finally {
        setLoadingUsername(false);
      }
    }, 800);

    return () => clearTimeout(delay);
  }, [formData.username]);
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, password: value }));
    const { conditions } = validatePassword(value);
    setPasswordConditions(conditions);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const validater = {
      name: { required: true, label: "Full name" },
      username: { required: true, label: "Username" },
      email: { required: true, type: "email", label: "Email" },
      password: { required: true, type: "Password" },
    };

    const validationError = validateForm(formData, validater);
    setValidation(validationError);
    if (Object.keys(validationError).length > 0) {
      showToast("error", "Please fill in all required fields!");
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setPasswordMatchError("Passwords do not match!");
      showToast("error", "Passwords do not match!");
      setLoading(false);
      return;
    }
    if (!agreePolicy) {
      showToast("error", "You must agree to the Privacy Policy and Terms!");
      setLoading(false);
      return;
    }

    try {
      const res = await signup({
        name: formData.name,
        username: formData.username,
        email: formData.email,
        password: formData.password,
        confrimPassword: formData.confirmPassword,
      });

      showToast("success", res?.data?.message);
      navigate("/verify-otp", { state: { email: formData.email } });
    } catch (err) {
      const msg =
        err?.response?.data?.message || "Something went wrong. Try again.";

      showToast("error", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen h-screen overflow-y-auto">
      {loading && <Loader />}
      <div className="w-full md:w-1/2 flex flex-col px-6 sm:px-10 md:px-20 py-10 gap-5 relative">
        <Header />
        <div className="flex flex-col justify-start items-start w-full max-w-[431px]  mx-auto">
          <div className="mb-6">
            <h2 className="text-[24px] md:text-[28px] font-bold mb-2">
              Create your free account
            </h2>
            <p className="text-sm ">
              Already using facile?{" "}
              <a href="/login" className="text-purple-400 underline">
                Login here
              </a>
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 w-full max-h-[80vh] pr-2 "
          >
            <div className="flex flex-col gap-[9px]">
              <label className="text-sm font-medium">
                Full Name <span className="text-[#FF676B]">*</span>
              </label>
              <Input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full rounded-[15px] h-[47px] focus:ring-2 focus:ring-purple-500"
              />
              {validation.name && (
                <p className="text-[#FF676B] text-xs">{validation.name}</p>
              )}
            </div>
            <div className="flex flex-col gap-[9px]">
              <label className="text-sm font-medium">
                Username <span className="text-[#FF676B]">*</span>
              </label>
              <Input
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className="w-full rounded-[15px] h-[47px] focus:ring-2 focus:ring-purple-500"
              />
              {loadingUsername && (
                <p className="text-gray-400 text-sm">
                  Checking availability...
                </p>
              )}
              {isUsernameAvailable && (
                <p className="text-green-400 text-sm flex gap-1">
                  <img src="/check.svg" />
                  Username available
                </p>
              )}
              {isUsernameAvailable === false && (
                <p className="text-[#FF676B] text-sm flex gap-1">
                  <img src="/cross.svg" />
                  Username not available
                </p>
              )}
            </div>
            <div className="flex flex-col gap-[9px]">
              <label className="text-sm font-medium">
                Email <span className="text-[#FF676B]">*</span>
              </label>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full rounded-[15px] h-[47px] focus:ring-2 focus:ring-purple-500"
              />
              {validation.email && (
                <p className="text-[#FF676B] text-xs">{validation.email}</p>
              )}
            </div>
            <div className="relative flex flex-col gap-[9px]">
              <label className="text-sm font-medium">
                Password <span className="text-[#FF676B]">*</span>
              </label>
              <Input
                name="password"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handlePasswordChange}
                className="w-full rounded-[15px] h-[47px] focus:ring-2 focus:ring-purple-500"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-11 cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>

              {formData.password && (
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
            </div>
            <div className="relative flex flex-col gap-[9px]">
              <label className="text-sm font-medium">
                Confirm Password <span className="text-[#FF676B]">*</span>
              </label>
              <Input
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={handleInputChange}
                className="w-full rounded-[15px] h-[47px] focus:ring-2 focus:ring-purple-500"
              />
              <span
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-11 cursor-pointer"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </span>
              {passwordMatchError && (
                <p className="text-[#FF676B] text-xs mt-1">
                  {passwordMatchError}
                </p>
              )}
            </div>

            <div className="flex items-center gap-[5px] text-sm flex-wrap">
              <input
                type="checkbox"
                checked={agreePolicy}
                onChange={(e) => setAgreePolicy(e.target.checked)}
                className="accent-purple-600 w-5 h-5 border border-[#B485FF] scale-90"
              />
              <p className="leading-none">
                Agree to{" "}
                <a href="#" className="text-purple-400 underline">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="#" className="text-purple-400 underline">
                  Terms & Conditions
                </a>
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 w-full max-w-[430px] mx-auto px-4 sm:px-0">
              <Button
                type="submit"
                className="w-full h-[50px] md:h-[57px] rounded-[15px] transition-all"
              >
                Continue
              </Button>

              <div className="text-center text-gray-500 text-sm sm:text-base">
                Or
              </div>

              <Button
                type="button"
                className="google w-full h-[50px] md:h-[57px] rounded-[15px] flex items-center justify-center gap-2"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
                  alt="Google"
                  className="w-5 h-5"
                />
                Get Started with Google
              </Button>
            </div>
          </form>
        </div>
      </div>
      <AuthRightPanel />
    </div>
  );
}

export const ConditionItem = ({ valid, text }) => (
  <div className="flex items-start gap-2">
    <div className={`mt-1 ${valid ? "text-green-500" : "text-red-500"}`}>
      {valid ? (
        <img src="/check.svg" alt="" />
      ) : (
        <img src="/cross.svg" alt="" />
      )}
    </div>
    <p className={`${valid ? "text-green-400" : "text-red-400"} text-sm`}>
      {text}
    </p>
  </div>
);
