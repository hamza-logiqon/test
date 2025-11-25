import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AuthRightPanel from "../shared/Authrightpanel";
import { login } from "@/services/auth";
import Header from "../shared/Header";
import Loader from "@/store/utils/Loader";
import { showToast } from "@/store/utils/toast";
import { useNavigate } from "react-router-dom";
import SelectUserType from "./SelectUser";

export default function Login() {
  const [formData, setFormData] = useState({
    emailOrUsername: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showSelectProfile, setShowSelectProfile] = useState(false);

  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.emailOrUsername || !formData.password) {
      showToast("error", "Please fill in all fields!");
      setLoading(false);
      return;
    }

    try {
      const res = await login({
        email: formData.emailOrUsername,
        password: formData.password,
      });

      if (res.status === 200) {
        showToast("success", "Login successful!");
        localStorage.setItem("token", res.data.token);
        console.log("respose", res);
        setShowSelectProfile(true);
      } else {
        showToast("error", res.data?.message || "Login failed!");
      }
    } catch (err) {
      showToast(
        "error",
        err.response?.data?.message || "Something went wrong!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {showSelectProfile ? (
        <SelectUserType />
      ) : (
        <div className="flex flex-col md:flex-row w-full min-h-screen overflow-hidden">
          {loading && <Loader />}
          <div className="w-full md:w-1/2 flex flex-col px-6 sm:px-10 md:px-20 py-10 relative">
            <Header />
            <div className="flex pt-4 flex-col  justify-start items-start w-full max-w-[431px] mx-auto">
              <div className="mb-6">
                <h2 className="text-[24px] md:text-[28px] font-bold mb-2">
                  Welcome Back
                </h2>
                <p className="text-sm">
                  Don’t have an account?{" "}
                  <a href="/signup" className="text-purple-400 underline">
                    Sign up
                  </a>
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 w-full max-h-[80vh] pr-2"
              >
                <div className="flex flex-col w-full gap-[9px]">
                  <label className="text-sm font-medium">
                    Email or Username
                  </label>
                  <Input
                    type="text"
                    name="emailOrUsername"
                    value={formData.emailOrUsername}
                    onChange={handleChange}
                    className="w-full h-[47px] rounded-[15px] border  focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                  />
                </div>
                <div className="relative flex flex-col w-full gap-[9px]">
                  <label className="text-sm font-medium">Password</label>
                  <Input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full h-[47px] rounded-[15px] border focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-11 cursor-pointer opacity-70"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </span>
                  <span className="text-sm  text-right cursor-pointer">
                    <a href="/forgot-password" className="hover:underline">
                      Forgot Password?
                    </a>
                  </span>
                </div>
                <div className="flex flex-col items-center gap-3 w-full max-w-[430px] mx-auto px-4 sm:px-0 mt-3">
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-[50px] sm:h-[55px] md:h-[57px] rounded-[15px] hover:opacity-80 transition-all text-[16px] sm:text-[17px] md:text-[18px] tracking-[0.03em] leading-[100%] font-[SF Pro Display]"
                  >
                    {loading ? "Logging in..." : "Continue"}
                  </Button>
                  <div className="flex items-start gap-[5px] text-sm flex-wrap">
                    <p className="leading-none">
                      By continuing you agree to our{" "}
                      <a href="#" className="text-purple-400  underline">
                        Term
                      </a>{" "}
                      and{" "}
                      <a href="#" className="text-purple-400 underline">
                        Privacy Policy
                      </a>
                    </p>
                  </div>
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
      )}
    </>
  );
}
