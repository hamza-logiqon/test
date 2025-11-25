import { useEffect, useState } from "react";
import { ChromePicker } from "react-color"; // Import ChromePicker
import { Switch } from "../../ui/switch";
import { useDispatch, useSelector } from "react-redux";
import {
  setEmailLayout,
  setSaveContact,
  setEmailToggle,
  setEmailBtnBgColor,
  setEmailBtnTextColor,
  setSaveBtnBgColor,
  setSaveBtnTextColor,
} from "@/app/stores/slices/profileSlice";
import ColorPickerPopUp from "../../shared/ColorPicker";

export default function ContactSection() {
  const [selectedLayout, setSelectedLayout] = useState("left");
  const [buttonText, setButtonText] = useState("Connect");
  const [bgColor, setBgColor] = useState("#000000");
  const [textColor, setTextColor] = useState("#ffffff");
  const [showColorPicker, setShowColorPicker] = useState(false); // State to toggle color picker visibility
  const [currentColor, setCurrentColor] = useState("#000000"); // Current selected color
  const [activeTab, setActiveTab] = useState("Background");
  const [buttonTab, setButtonTab] = useState("Background");
  const [saveContactToggle, setSaveContactToggle] = useState(false);
  const [showCardColorPicker, setShowCardColorPicker] = useState(false);
  const [currentEmailColor, setCurrentEmailColor] = useState("#ffffff");
  const [currentButtonColor, setCurrentButtonColor] = useState("#ffffff");

  const colors = [
    "#FFFFFF",
    "#E0E6EF",
    "#A6AEC5",
    "#000000",
    "#E05A59",
    "#F4A63A",
    "#F7D858",
    "#4CAF50",
    "#6AA7FF",
    "#A469FF",
  ];
  const dispatch = useDispatch();
  const selectedEmailLayout = useSelector((state) => state.profile.emailLayout);
  const emailToggle = useSelector((state) => state.profile.emailToggle);
  const emailBtnBgColor = useSelector((s) => s.profile.emailBtnBgColor);
  const emailBtnTextColor = useSelector((s) => s.profile.emailBtnTextColor);

  const saveBtnBgColor = useSelector((s) => s.profile.saveBtnBgColor);
  const saveBtnTextColor = useSelector((s) => s.profile.saveBtnTextColor);

  const handleLayoutChange = (layout) => {
    dispatch(setEmailLayout(layout));
  };
  const handleColorChange = (color) => {
    setCurrentColor(color.hex); // Update current color state
    setBgColor(color.hex); // Update background color
  };
  const handleEmailToggle = () => {
    dispatch(setEmailToggle(!emailToggle));
  };
  const handleSaveContactToggle = () => {
    setSaveContactToggle((prev) => {
      const newValue = !prev;
      dispatch(setSaveContact(newValue));
      return newValue;
    });
  };
  // useEffect(() => {
  //   if (buttonTab === "Background") {
  //     dispatch(setEmailBtnBgColor(currentColor)); // Use selected color
  //   } else {
  //     dispatch(setEmailBtnTextColor(currentColor));
  //   }
  // }, [buttonTab, currentColor]);

  // useEffect(() => {
  //   if (activeTab === "Background") {
  //     dispatch(setSaveBtnBgColor(currentColor));
  //   } else {
  //     dispatch(setSaveBtnTextColor(currentColor));
  //   }
  // }, [activeTab, currentColor]);

  return (
    <div className="flex flex-col gap-10 w-full max-w-[1100px] mx-auto">
      {/* EMAIL CONTACT FORM */}
      <div className="flex flex-col gap-2 dark:bg-[#303030] bg-[#F5F5F5] rounded-2xl p-6 border border-[#C0C0C017] w-full max-w-[700px]">
        <h2 className="dark:text-white text-black text-[16px] font-bold">
          Email Contact Form
        </h2>

        <div className="flex items-center justify-between w-full">
          <p className="dark:text-white text-black opacity-50 text-[15px] font-medium">
            Let visitors share their email with you through a contact form
          </p>
          <Switch
            id="lead-capture"
            checked={emailToggle}
            onCheckedChange={handleEmailToggle}
          />
        </div>
      </div>
      {emailToggle && (
        <div className="flex flex-col gap-6 dark:bg-[#303030] bg-[#F5F5F5] rounded-2xl p-6 border border-[#C0C0C017] w-full max-w-[700px]">
          <div className="dark:bg-[#3F3F3F] p-4 rounded-2xl">
            <h3 className="dark:text-white text-black text-[16px] font-semibold mb-4">
              Layout
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div
                onClick={() => handleLayoutChange("left")}
                className={`cursor-pointer rounded-xl p-4 border-[2px] ${
                  selectedEmailLayout === "left"
                    ? "border-white bg-[#3A3A3A]"
                    : "border-[#545454]"
                }`}
              >
                <div className="flex items-center gap-3 dark:bg-[#7C7C7C] rounded-xl">
                  <input
                    readOnly
                    value="Email"
                    className="bg-transparent p-4 h-11 text-white border-none outline-none text-sm w-full"
                  />
                  <a
                    type="button"
                    className="bg-black h-11 text-white text-sm px-4 py-3 rounded-lg"
                  >
                    Connect
                  </a>
                </div>
              </div>

              <div
                onClick={() => handleLayoutChange("right")}
                className={`cursor-pointer rounded-xl p-4 border-[2px] ${
                  selectedEmailLayout === "right"
                    ? "border-white bg-[#3A3A3A]"
                    : "border-[#545454]"
                }`}
              >
                <div className="flex flex-col gap-3">
                  <div className="dark:bg-[#7C7C7C] px-4 py-3 rounded-xl text-left text-sm">
                    Email
                  </div>
                  <a
                    type=" button"
                    className="bg-black items-center flex justify-center text-white text-sm px-4 py-2 rounded-lg"
                  >
                    Connect
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="dark:bg-[#3F3F3F] p-4 rounded-2xl">
            <h3 className="dark:text-white text-black text-[16px] font-semibold mb-1">
              Button Customization
            </h3>
            <p className="dark:text-white text-black opacity-50 text-[12px] mb-4">
              Customize form button
            </p>
            <input
              value="Connect"
              readOnly
              className="w-full dark:bg-[#2B2B2B] dark:text-white text-white px-4 py-3 rounded-xl border border-[#5B5B5B] outline-none"
            />
            <div className="flex flex-col sm:flex-row items-center border border-[#EAECF04A] dark:bg-[#3F3F3F] bg-[#F9FAFB] rounded-full mt-4 mb-5">
              {["Background", "Name"].map((tab) => (
                <a
                  type="button"
                  key={tab}
                  onClick={() => setButtonTab(tab)}
                  className={`flex-1 text-center py-2 text-sm rounded-full transition
                        ${
                          buttonTab === tab
                            ? "bg-black text-white font-medium"
                            : "dark:text-white/60 text-black/60 dark:hover:text-white"
                        }`}
                >
                  {tab}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3 mt-4 flex-wrap">
              {colors.map((c) => (
                <div
                  key={c}
                  onClick={() => {
                    setCurrentEmailColor(c), setShowCardColorPicker("email");
                  }}
                  style={{ backgroundColor: c }}
                  className="w-8 h-8 rounded-full cursor-pointer border border-white/20"
                />
              ))}
            </div>

            {/* {showColorPicker && (
            <div className="absolute top-50 left-50 z-10">
              <ChromePicker
                color={currentColor}
                onChange={handleColorChange}
                onBlur={() => setShowColorPicker(false)} // Close the color picker when clicked outside
              />
            </div>
          )} */}
          </div>
        </div>
      )}

      {/* SAVE CONTACT */}
      <div className="flex flex-col gap-2 dark:bg-[#303030] bg-[#F5F5F5] rounded-2xl p-6 border border-[#C0C0C017] w-full max-w-[700px]">
        <div className="flex items-center justify-between w-full">
          <h2 className="dark:text-white text-black text-[16px] font-bold">
            Save Contact
          </h2>
          <Switch
            id="lead-capture"
            checked={saveContactToggle}
            onCheckedChange={handleSaveContactToggle}
          />
        </div>
      </div>
      {saveContactToggle && (
        <div className="flex flex-col  dark:bg-[#303030] bg-[#F5F5F5] rounded-2xl p-4 border border-[#C0C0C017] w-full max-w-[700px]">
          <h3 className="dark:text-white text-black text-[16px] font-semibold mb-1">
            Save Contact Button Customization
          </h3>
          <p className="dark:text-white text-black opacity-50 text-[12px] mb-4">
            Customize form button
          </p>
          <input
            readOnly
            value="Save Contact"
            className="w-full dark:bg-[#2B2B2B] dark:text-white text-white px-4 py-3 rounded-xl border border-[#5B5B5B] outline-none"
          />
          <div className="flex flex-col sm:flex-row items-center border border-[#EAECF04A] dark:bg-[#3F3F3F] bg-[#F9FAFB] rounded-full mt-4 mb-5">
            {["Background", "Name"].map((tab) => (
              <a
                type="button"
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 text-center py-2 text-sm rounded-full transition
                        ${
                          activeTab === tab
                            ? "bg-black text-white font-medium"
                            : "dark:text-white/60 text-black/60 dark:hover:text-white"
                        }`}
              >
                {tab}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3 mt-4 flex-wrap">
            {colors.map((c) => (
              <div
                key={c}
                onClick={() => {
                  setCurrentButtonColor(c);
                  setShowCardColorPicker("save");
                }}
                style={{ backgroundColor: c }}
                className="w-8 h-8 rounded-full cursor-pointer border border-white/20"
              />
            ))}
          </div>

          {/* {showColorPicker && (
            <div className="absolute top-50 left-50 z-10">
              <ChromePicker
                color={currentColor}
                onChange={handleColorChange}
                onBlur={() => setShowColorPicker(false)} // Close the color picker when clicked outside
              />
            </div>
          )} */}
        </div>
      )}
      {showCardColorPicker && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[9999]">
          <div className="relative">
            <ColorPickerPopUp
              currentColor={
                showCardColorPicker === "email"
                  ? currentEmailColor
                  : currentButtonColor
              }
              onSelect={(newColor) => {
                if (showCardColorPicker === "email") {
                  setCurrentEmailColor(newColor);
                  buttonTab === "Background"
                    ? dispatch(setEmailBtnBgColor(newColor))
                    : dispatch(setEmailBtnTextColor(newColor));
                } else if (showCardColorPicker === "save") {
                  setCurrentButtonColor(newColor);
                  activeTab === "Background"
                    ? dispatch(setSaveBtnBgColor(newColor))
                    : dispatch(setSaveBtnTextColor(newColor));
                }
              }}
              onClose={() => setShowCardColorPicker(false)}
            />
            <button
              onClick={() => setShowCardColorPicker(false)}
              className="absolute -top-3 -right-3 bg-white text-black rounded-full w-7 h-7 flex items-center justify-center"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
