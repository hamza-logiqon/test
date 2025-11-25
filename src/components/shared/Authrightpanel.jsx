import ThemeToggle from "@/store/utils/ThemeBtn";
import React, { useEffect, useState } from "react";

export default function AuthRightPanel() {
  const images = [
    {
      imgae: "thin-2-custom 1.svg",
      title: "Pick Your Style",
      description: "Choose a smart card, bracelet, or ring from the store.",
    },
    {
      imgae: "thin-2-custom 1.svg",
      title: "Share with a Tap",
      description: "Instantly share your profile anytime, anywhere.",
    },
    {
      imgae: "thin-2-custom 1.svg",
      title: "Make It Yours",
      description: "Add your details and customize your profile.",
    },
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden md:flex w-1/2 bg-[#EDE6FF] flex-col items-center justify-center p-10 fixed right-0 top-0 bottom-0">
      <div className="absolute top-4 right-6 z-10">
        <ThemeToggle />
      </div>
      <img
        src={images[currentIndex].imgae}
        alt="carousel"
        className="w-[300px] sm:w-[400px] md:w-[548px] h-auto object-contain mb-6 transition-all duration-500 ease-in-out"
      />

      <h4 className="text-black text-[36px] md:text-xl font-semibold mb-2">
        {images[currentIndex].title}
      </h4>
      <p className="text-gray-600 text-sm text-center w-[260px]">
        {images[currentIndex].description}
      </p>
      <div className="flex mt-4 gap-2">
        {images.map((_, index) => (
          <div
            key={index}
            className={`rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "w-[46px] h-[13px] bg-purple-600"
                : "w-[13px] h-[13px] bg-gray-300"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
}
