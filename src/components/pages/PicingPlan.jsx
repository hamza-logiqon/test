import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PricingPlan() {
  const [billing, setBilling] = useState("monthly");
  const navigate = useNavigate();

  const plans = [
    {
      name: "facile Basic",
      price: "0",
      features: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"],
    },
    {
      name: "facile Everyday",
      price: "0",
      features: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"],
    },
    {
      name: "facile Pro",
      price: "0",
      features: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"],
    },
  ];

  const handleSelect = (planName) => {
    localStorage.setItem("selectedPlan", planName); // save plan
    navigate("/signup");
  };

  return (
    <div className="min-h-screen relative px-6 pt-6">
      <img
        src="/facile.svg"
        alt="logo"
        className="absolute top-8 left-8 w-20 md:top-6 md:left-6 md:w-[110px] opacity-90"
      />
      <button
        className="back absolute top-[70px] left-4 md:top-[120px] md:left-6 bg-[#ACACAC85] 
             p-2 md:p-2.5 rounded-3xl transition opacity-70 hover:opacity-100"
      >
        <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 text-white" />
      </button>

      <div className="py-5">
        <div className="text-center mt-25">
          <h1 className="text-[60px] font-bold">
            Choose the Plan That Fits You Best
          </h1>
          <p className="text-[25px] opacity-60 mt-2 hover:text-purple-300">
            Find the right package for your needs — simple, transparent, and
            built to grow with you.
          </p>
        </div>

        <div className="flex justify-center mt-6">
          <div className="border-2 border-black rounded-[15px] flex overflow-hidden">
            {/* Monthly Button */}
            <a
              type="button"
              onClick={() => setBilling("monthly")}
              className={`px-6 py-2 text-sm rounded-l-[10px] transition-colors ${
                billing === "monthly"
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-gray-200"
              }`}
            >
              Monthly
            </a>

            {/* Annually Button */}
            <a
              type="button"
              onClick={() => setBilling("annually")}
              className={`px-6 py-2 text-sm rounded-r-[10px] transition-colors ${
                billing === "annually"
                  ? "bg-black text-white"
                  : "bg-white text-black hover:bg-gray-200"
              }`}
            >
              Annually
            </a>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto h-[680px] mt-10 pb-10">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className="dark:bg-[#222222] rounded-xl p-6 shadow-lg flex flex-col justify-between"
            >
              <div className="flex flex-col gap-5">
                <h2 className="text-[30px] font-bold mb-2">{plan.name}</h2>
                <p className="text-[50px] font-bold">
                  ${plan.price}
                  <span className="text-[22px] font-normal opacity-70">
                    {" "}
                    per month
                  </span>
                </p>
                <ul className="space-y-2 text-sm">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-3 h-3 bg-white rounded-full"></span>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleSelect(plan.name)}
                className="getstarted h-[70px] text-[18px] w-full bg-black py-2 rounded-2xl text-sm mt-4"
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
