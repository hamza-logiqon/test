"use client";

import { useState, useRef } from "react";
import { ChevronDownIcon, RotateCcw, Plus, X, Ban } from "lucide-react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

const colors = [
  "#ffffff",
  "#a3a8b8",
  "#7b849b",
  "#000000",
  "#e67e22",
  "#f1c40f",
  "#2ecc71",
  "#3498db",
  "#9b59b6",
];

export default function CustomAccordion({
  onBgChange,
  onBlurChange,
  onTextColorChange,
  onFontChange,
  backgroundInputRef,
}) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className="w-full space-y-3"
    >
      {/* --- Text Color Customization --- */}
      <AccordionItem value="about">
        <AccordionTrigger>About Customization</AccordionTrigger>
        <AccordionContent>
          <div className="p-4 rounded-2xl dark:bg-[#2f2f2f] bg-[#F5F5F5]">
            <div className="flex items-center justify-between mb-3">
              <span className=" font-medium text-sm">
                Text Color Customization
              </span>
              <a
                type="button"
                className="flex items-center gap-1 text-gray-400 text-sm hover:text-white transition"
                onClick={() => onTextColorChange?.("#ffffff")}
              >
                <RotateCcw size={14} />
                Reset colors to default
              </a>
            </div>

            <div className="flex gap-3 flex-wrap mb-4">
              {colors.map((color, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full border-2 border-[#3a3a3a] cursor-pointer"
                  style={{ backgroundColor: color }}
                  onClick={() => onTextColorChange?.(color)}
                ></div>
              ))}
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="profile">
        <AccordionTrigger>Profile Customization</AccordionTrigger>
        <AccordionContent>
          <ProfileCustomizationUI
            onBgChange={onBgChange}
            onBlurChange={onBlurChange}
            backgroundInputRef={backgroundInputRef}
          />
        </AccordionContent>
      </AccordionItem>
    </AccordionPrimitive.Root>
  );
}

/* Accordion Building Blocks */
function AccordionItem({ className, ...props }) {
  return (
    <AccordionPrimitive.Item
      className={cn(
        "border-none bg-[#F5F5F5] dark:bg-[#2f2f2f] rounded-2xl",
        className
      )}
      {...props}
    />
  );
}

function AccordionTrigger({ children, className, ...props }) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group w-full text-sm font-medium outline-none transition-all px-5 py-3 text-left flex justify-between items-center",
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon className="w-5 h-5 text-gray-300 ml-auto transition-transform duration-200 group-data-[state=open]:rotate-180" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({ children, className, ...props }) {
  return (
    <AccordionPrimitive.Content
      className="accordion-content rounded-b-xl data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden"
      {...props}
    >
      <div className={cn(" rounded-2xl px-1 py-1  m-4 text-sm", className)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  );
}

function ProfileCustomizationUI({
  onBgChange,
  onBlurChange,
  backgroundInputRef,
}) {
  const [blur, setBlur] = useState(50);
  const [backgroundImages, setBackgroundImages] = useState([]);
  const [selectedBg, setSelectedBg] = useState("none");
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const newImageUrl = URL.createObjectURL(file);
    setBackgroundImages((prev) => [...prev, { src: newImageUrl }]);
    setSelectedBg(newImageUrl);
    onBgChange?.(newImageUrl);
  };

  const handleRemoveImage = (index) => {
    setBackgroundImages((prev) => prev.filter((_, i) => i !== index));
    onBgChange?.("none");
    setSelectedBg("none");
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="flex flex-col gap-2 p-4 rounded-2xl dark:bg-[#2f2f2f] bg-[#F5F5F5]">
          <div className="flex items-center justify-between">
            <span className="text-[#000000] dark:text-white font-medium text-sm">
              Font
            </span>
            <a
              type="button"
              className="flex items-center gap-1 text-[#000000] dark:text-white text-sm 
             transition"
              onClick={() => onFontChange?.("Inter")}
            >
              <RotateCcw size={14} />
              Reset Font to default
            </a>
          </div>
          <select
            className="dark:bg-[#3a3a3a] bg:[#FAFAFA] border border-[#C0C0C075] dark:border-[#4a4a4a] text-black dark:text-white  text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#555]"
            onChange={(e) => onFontChange?.(e.target.value)}
          >
            <option>Inter</option>
            <option>Poppins</option>
            <option>Roboto</option>
            <option>SF Pro Display</option>
          </select>
        </div>
        <div className="flex flex-col gap-2 p-4 rounded-2xl dark:bg-[#2f2f2f] bg-[#F5F5F5] mt-2">
          <div className="flex items-center justify-between mb-3 mt-2 ">
            <span className="text-[#000000] dark:text-white font-medium text-sm">
              Background Color
            </span>
            <a
              type="button"
              className="flex items-center gap-1 text-[#000000] dark:text-white text-sm  transition"
              onClick={() => onBgChange?.("none")}
            >
              <RotateCcw size={14} />
              Reset colors to default
            </a>
          </div>

          <div className="flex gap-3 flex-wrap">
            {colors.map((color, i) => (
              <div
                key={i}
                className={`w-7 h-7 rounded-full border-2 cursor-pointer ${
                  selectedBg === color ? "border-white" : "border-[#3a3a3a]"
                }`}
                style={{ backgroundColor: color }}
                onClick={() => {
                  setSelectedBg(color);
                  onBgChange?.(color);
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 p-4 rounded-2xl dark:bg-[#2f2f2f] bg-[#F5F5F5] mt-2">
        <span className="text-[#000000] dark:text-white font-medium text-sm block mb-3">
          Background Image
        </span>
        <div className="flex items-center gap-3 flex-wrap">
          <div
            className={`w-[58px] h-[92px] rounded-lg border-2 flex items-center justify-center cursor-pointer text-gray-400 text-sm ${
              selectedBg === "none"
                ? "border-white bg-[#3a3a3a]"
                : "border-[#3a3a3a] bg-[#2f2f2f]"
            }`}
            onClick={() => {
              setSelectedBg("none");
              onBgChange?.("none");
            }}
          >
            <Ban size={16} />
          </div>

          {backgroundImages.map((img, idx) => (
            <div
              key={idx}
              className="relative group w-[58px] h-[92px] cursor-pointer"
              onClick={() => {
                setSelectedBg(img.src);
                onBgChange?.(img.src);
              }}
            >
              <img
                src={img.src}
                alt={`bg-${idx}`}
                className={`w-full h-full object-cover rounded-lg border-2 ${
                  selectedBg === img.src ? "border-white" : "border-[#3a3a3a]"
                }`}
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveImage(idx);
                }}
                className="absolute -top-1.5 -right-1.5 bg-black/60 rounded-full p-0.5 opacity-100 transition"
              >
                <X size={12} className="text-white" />
              </button>
            </div>
          ))}

          <div
            className="w-[58px] h-[92px] rounded-lg bg-[#3a3a3a] flex items-center justify-center cursor-pointer hover:bg-[#4a4a4a] transition"
            onClick={() => backgroundInputRef.current?.click()}
          >
            <Plus className="text-gray-300" size={16} />
          </div>

          <input
            type="file"
            accept="image/*"
            ref={backgroundInputRef || fileInputRef}
            onChange={handleImageUpload}
            className="hidden"
          />
        </div>
        <div>
          <label className="text-[#000000] dark:text-white font-medium text-sm block mb-2">
            Blur Background Image
          </label>
          <input
            type="range"
            min="0"
            max="100"
            value={blur}
            onChange={(e) => {
              const newValue = e.target.value;
              setBlur(newValue);
              onBlurChange?.(newValue);
            }}
            className="w-full accent-[#6b6b6b]"
          />
          <div className="text-gray-400 text-xs mt-1">{blur}</div>
        </div>
      </div>
    </div>
  );
}
