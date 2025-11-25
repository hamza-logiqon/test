import React, { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });
  const [selectedPlan, setSelectedPlan] = useState(
    localStorage.getItem("selectedPlan") || "facile Basic"
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.documentElement.classList.contains("dark"));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="top-[30px] left-[30px] md:top-[42px] flex flex-col items-start gap-10">
      <img
        src={isDarkMode ? "/facile.svg" : "/Facile-black.svg"}
        alt="Facile"
        className="w-[90px] md:w-[110px] h-auto object-contain transition-all duration-300"
      />

      <div className="flex items-center  gap-3">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className=" back flex   transitionflex items-center justify-center bg-[#ACACAC85] p-2 rounded-full transition"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        {/* Chosen plan label */}
        <div className="bg-black text-white text-sm md:text-base font-medium px-3 py-1.5 rounded-md flex items-center">
          Your chosen plan:&nbsp;
          <span className="text-[#B48CFF] font-semibold">{selectedPlan}</span>
        </div>
      </div>
    </div>
  );
}
