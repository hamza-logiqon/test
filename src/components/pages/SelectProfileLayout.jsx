import { useState } from "react";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SelectProfileLayout() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(0);
  const [activeTab, setActiveTab] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);

  const tabs = ["Network", "RescueID", "Storefront"];

  return (
    <div className="w-full h-full rounded-2xl p-4 md:p-10">
      <div className="flex justify-between items-center mb-10">
        <img src="/facile.svg" alt="logo" className="h-7 opacity-90" />
        <a
          onClick={() => navigate("/edit-profile")}
          className="text text-sm hover:text-white underline"
        >
          Skip for now
        </a>
      </div>
      <div className="p-4 md:p-10 flex flex-col gap-10 md:gap-[50px]">
        <div className="text-center mb-8 gap-[27px]">
          <div className="text-center mb-8">
            <h2 className="text-white text-2xl md:text-3xl font-bold">
              Choose Your Profile Layout
            </h2>
            <p className=" text-xs md:text-sm mt-2">
              Pick a template that defines how your profile will appear to
              others. <br />
              You can customize colors, sections, and details later.
            </p>
          </div>
          <div className="flex justify-center gap-3 mb-8">
            {tabs.map((tab, i) => (
              <a
                type="button"
                key={i}
                onClick={() => {
                  setActiveTab(i);
                  setSelectedCard(null);
                }}
                className={`px-5 py-2 rounded-full text-sm transition
                ${
                  activeTab === i
                    ? "bg-[#4F2E86] text-white border-2 border-[#B485FF]"
                    : "bg-[#626262] border-2  text-[#A9A9A9]"
                }
              `}
              >
                {tab}
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center mb-10">
          {[
            { label: "Simple Tag", image: "/Pet-2.png" },
            { label: "Bold Bark", image: "/Pet-3.png" },
            { label: "Alpha Mode", image: "/Pet-1.png" },
          ].map((item, index) => (
            <div
              key={index}
              onClick={() => activeTab !== null && setSelectedCard(index)}
              className={`relative w-[280px] md:w-[350px] h-[330px] md:h-[353px] bg-[#3F3F3F] rounded-xl cursor-pointer transition
          ${selectedCard === index ? "border-2 border-[#4F2E86]" : null}
          ${activeTab === null ? "opacity-90 cursor-not-allowed" : ""}
        `}
            >
              {selectedCard === index && (
                <div className="absolute top-0 right-0 bg-[#4F2E86] rounded-bl-2xl p-3 text-white shadow-md">
                  <Check size={20} />
                </div>
              )}

              <div className="w-full h-full rounded-xl overflow-hidden relative">
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-full object-cover scale-[1.5] pt-15 object-top"
                />
                <div
                  className="absolute bottom-0 left-0 w-full h-[90px]
                    bg-linear-to-t from-black/80 to-transparent
                    flex items-end justify-center pb-3"
                >
                  <p className="text-white text-[29px] font-semibold">
                    {item.label}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          {activeTab !== null && selectedCard !== null && (
            <a
              type="button"
              onClick={() => navigate("/dashboard")}
              className="bg-[#4F2E86] w-50 md:w-60 hover:bg-purple-700 transition text-white text-center px-10 md:px-16 py-3 text-base md:text-lg rounded-full font-semibold"
            >
              Next
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
