import React from "react";
import { Edit2 } from "lucide-react";

export default function QRCustomizerScreen() {
  return (
    <div className="w-full h-full bg-[#1B1B1B] p-6 flex items-center justify-center">
      {/* Main Container */}
      <div
        className="bg-[#2A2A2A] rounded-2xl p-6 w-full max-w-[950px] h-[811px] 
      flex flex-col md:flex-row gap-8 shadow-xl"
      >
        {/* LEFT SIDE */}
        <div className="flex flex-col w-full md:w-[55%] gap-6">
          {/* Custom Logo */}
          <div className="w-full">
            <h2 className="text-lg font-semibold mb-1">Custom Logo</h2>
            <p className="text-sm text-gray-300 mb-4">
              Add custom logo to be displayed in the middle of the facile
              profile QR Code.
            </p>

            <div className="w-[120px] h-[120px] bg-gray-500 rounded-full flex items-center justify-center relative mb-4">
              <span>Logo</span>
              <a
                type="button"
                className="absolute bottom-2 right-2 bg-black p-1.5 rounded-full"
              >
                <Edit2 size={16} className="text-white" />
              </a>
            </div>

            {/* Logo Size Buttons */}
            <div className="bg-[#1F1F1F] p-3 rounded-xl flex justify-between mb-3 w-full">
              <a className="px-4 py-1.5 rounded-xl bg-black text-sm">
                Standard
              </a>
              <a className="px-4 py-1.5 rounded-xl bg-[#3A3A3A] text-sm">
                Small
              </a>
            </div>

            {/* Logo Shape Buttons */}
            <div className="bg-[#1F1F1F] p-3 rounded-xl flex justify-between w-full">
              <a className="px-4 py-1.5 rounded-xl bg-black text-sm">Round</a>
              <a className="px-4 py-1.5 rounded-xl bg-[#3A3A3A] text-sm">
                Square
              </a>
            </div>
          </div>

          {/* Text Customization */}
          <div className="w-full">
            <h2 className="text-lg font-semibold mb-2">Text Customization</h2>

            <div className="flex items-center justify-between bg-[#1F1F1F] p-3 rounded-xl mb-3 w-full">
              <span className="text-sm text-gray-300">Text Position</span>
              <div className="flex gap-2">
                <a className="px-4 py-1.5 rounded-xl bg-black text-sm">Top</a>
                <a className="px-4 py-1.5 rounded-xl bg-[#3A3A3A] text-sm">
                  Bottom
                </a>
              </div>
            </div>

            <input
              className="w-full bg-[#1F1F1F] h-[45px] rounded-xl px-3 text-sm outline-none"
              placeholder="Scan Me"
            />
          </div>

          {/* Customize QR Color */}
          <div className="w-full">
            <h2 className="text-lg font-semibold mb-2">Customize QR Color</h2>
            <div className="bg-[#1F1F1F] p-4 rounded-xl flex items-center gap-3 flex-wrap w-full">
              {[
                "#FFFFFF",
                "#BCC0C6",
                "#A3B8D0",
                "#000000",
                "#D94F3D",
                "#E19A39",
                "#E4D047",
                "#4CAF50",
                "#B455E0",
              ].map((c, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full cursor-pointer border border-gray-600"
                  style={{ backgroundColor: c }}
                />
              ))}

              <a className="text-xs text-gray-300 ml-auto underline">
                Reset colors to default
              </a>
            </div>
          </div>

          {/* Bottom Buttons */}
          <div className="w-full flex justify-between gap-3 mt-auto">
            <button className="w-1/2 bg-white text-black h-[55px] rounded-full text-sm font-semibold">
              Add to apple wallet
            </button>
            <button className="w-1/2 bg-white text-black h-[55px] rounded-full text-sm font-semibold">
              Download QR
            </button>
          </div>
        </div>

        {/* RIGHT SIDE – QR PREVIEW */}
        <div className="flex justify-center items-start md:items-start w-full md:w-[45%] pt-2">
          <div className="bg-white rounded-2xl p-4 w-[300px] shadow-lg flex flex-col items-center">
            <p className="text-black text-sm font-semibold mb-2">Scan Me</p>

            <img
              src="/mnt/data/a5725359-ef9c-41ee-83ea-649c2d4758d9.png"
              alt="qr-preview"
              className="w-[240px] h-[240px] rounded-xl object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
