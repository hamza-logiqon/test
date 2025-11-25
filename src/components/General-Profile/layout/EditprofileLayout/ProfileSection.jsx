"use client";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Copy, Edit2Icon, QrCode } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import CustomAccordion from "@/components/shared/CustomAccordion";
import LinksSection from "@/components/General-Profile/Links/LinksSection";
import Loader from "@/store/utils/Loader";
import ImageCropModal from "./ImageCropModal";

import { useDispatch, useSelector } from "react-redux";
import {
  setProfileField,
  setCropModal,
  setCropResult,
  setBg,
  setBlur,
  setTextColor,
  setFontFamily,
  saveProfile,
  setProfileShape,
  setLeadCapture,
} from "@/app/stores/slices/profileSlice";

import {
  selectProfile,
  selectImages,
  selectCustom,
  selectCrop,
  selectLoading,
} from "@/app/stores/selectors/profileSelectors";
import LivePreview from "@/components/shared/Livepreview";
import ContactSection from "@/components/General-Profile/Contact/Contactsecton";
import ECommerceSection from "@/components/General-Profile/Ecommerce/ECommerce";
import MediaSection from "@/components/General-Profile/Media/Mediasection";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import QRCustomizerScreen from "@/components/shared/QRCustomizerScreen";

export default function ProfileSection() {
  const dispatch = useDispatch();

  const profile = useSelector(selectProfile);
  const { profileImg, logoImg, bannerImg } = useSelector(selectImages);
  const { selectedBg, blur, textColor, fontFamily } = useSelector(selectCustom);
  const [showQRModal, setShowQRModal] = useState(false);

  const { cropModalOpen, cropImageSrc, cropType, cropFor } =
    useSelector(selectCrop);
  const loading = useSelector(selectLoading);

  const platformLinks = useSelector(
    (state) => state.profile.platformLinks || []
  );

  const profileInputRef = useRef(null);
  const logoInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const backgroundInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(setProfileField({ name, value }));
  };

  const handleImageUpload = (e, type) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const url = reader.result;
      dispatch(
        setCropModal({
          open: true,
          src: url,
          type: type === "profile" ? "round" : "rect",
          for: type,
        })
      );
      dispatch(setCropResult({ type, url }));
    };
    reader.readAsDataURL(file);
  };

  const handleEditClick = (imgSrc, type) => {
    if (!imgSrc) {
      const map = {
        profile: profileInputRef,
        logo: logoInputRef,
        banner: bannerInputRef,
      };
      map[type].current?.click();
      return;
    }
    dispatch(
      setCropModal({
        open: true,
        src: imgSrc,
        type: type === "profile" ? "round" : "rect",
        for: type,
      })
    );
  };

  const handleUpdateProfile = async () => {
    const formData = new FormData();

    formData.append("firstName", profile.firstName);
    formData.append("lastName", profile.lastName);
    formData.append("bio", profile.bio);
    formData.append("fontFamily", fontFamily);
    formData.append("textColor", textColor);
    formData.append("backgroundColor", selectedBg);
    formData.append("bannerColor", blur);

    if (profileInputRef.current?.files[0])
      formData.append("profileImage", profileInputRef.current.files[0]);
    if (bannerInputRef.current?.files[0])
      formData.append("bannerImage", bannerInputRef.current.files[0]);
    if (logoInputRef.current?.files[0])
      formData.append("logoImage", logoInputRef.current.files[0]);
    if (backgroundInputRef.current?.files[0])
      formData.append("backgroundImage", backgroundInputRef.current.files[0]);
    formData.append("platformLinks", JSON.stringify(platformLinks));

    dispatch(saveProfile(formData));
  };
  const leadCapture = useSelector((state) => state.profile.leadCapture);

  const toggleLeadCapture = (checked) => {
    dispatch(setLeadCapture(checked));
  };

  return (
    <>
      <div className="flex flex-col gap-4 w-full max-w-[1200px] mx-auto">
        <ImageCropModal
          isOpen={cropModalOpen}
          onClose={() => dispatch(setCropModal({ open: false }))}
          image={cropImageSrc}
          shape={cropType}
          onShapeChange={(s) => dispatch(setProfileShape(s))}
          onCropComplete={(cropped) => {
            dispatch(setCropResult({ type: cropFor, url: cropped }));
            dispatch(setCropModal({ open: false }));
          }}
        />
        {loading && <Loader />}

        <div className="flex flex-col w-full p-4 md:p-6 bg-[#ffffff] dark:bg-[#262626] rounded-lg gap-8 transition-colors">
          <Tabs defaultValue="about" className="w-full">
            <div className="bg-[#F9FAFB] dark:bg-[#3F3F3F] rounded-full py-1 w-full max-w-[1100px] h-11 mx-auto">
              <TabsList className="flex justify-between rounded-full w-full">
                {["About", "Links", "Contact", "E-commerce", "Media"].map(
                  (tab) => (
                    <TabsTrigger
                      asChild
                      key={tab}
                      value={tab.toLowerCase()}
                      className="flex-1 text-center  text-sm font-medium text-gray-700 dark:text-gray-300 rounded-full transition-all data-[state=active]:bg-black sm:data-[state=active]:h-11 data-[state=active]:h-9 data-[state=active]:text-white data-[state=active]:rounded-full"
                    >
                      <a>{tab}</a>
                    </TabsTrigger>
                  )
                )}
              </TabsList>
            </div>

            <div className="flex flex-col lg:flex-row justify-between gap-4 mt-6 w-full">
              <div className="flex flex-col w-full lg:w-[600px] gap-6">
                <TabsContent value="about">
                  <div className="flex flex-col gap-4 bg-[#F5F5F5] dark:bg-[#3F3F3F] rounded-2xl p-4 md:p-6 transition-colors">
                    <div className="w-full mt-1">
                      <div className="flex items-center justify-between w-full h-[59px] dark:bg-[#3A3A3A] bg-white rounded-2xl px-4">
                        <Label
                          htmlFor="lead-capture"
                          className="text-black dark:text-white"
                        >
                          Business Profile
                        </Label>
                        <Switch
                          id="lead-capture"
                          checked={leadCapture}
                          onCheckedChange={toggleLeadCapture}
                        />
                      </div>
                    </div>
                    <div className="flex flex-row items-center gap-2">
                      {[
                        {
                          img: profileImg,
                          label: "Profile Picture",
                          ref: profileInputRef,
                          type: "profile",
                        },
                        {
                          img: logoImg,
                          label: "Logo",
                          ref: logoInputRef,
                          type: "logo",
                        },
                        {
                          img: bannerImg,
                          label: "Banner",
                          ref: bannerInputRef,
                          type: "banner",
                          isBanner: true,
                        },
                      ].map((item, idx) => (
                        <div
                          key={idx}
                          className={`relative ${
                            item.isBanner
                              ? "w-full sm:w-[303px] h-[124px]"
                              : "w-[124px] h-[124px]"
                          }`}
                        >
                          {item.img ? (
                            <img
                              src={item.img}
                              alt={item.label.toLowerCase()}
                              className={`w-full h-full ${
                                item.isBanner ? "rounded-lg" : "rounded-full"
                              } object-cover`}
                            />
                          ) : (
                            <div
                              className={`flex items-center justify-center font-normal text-sm ${
                                item.isBanner
                                  ? "w-full h-full rounded-lg bg-gray-400 dark:bg-[#7B7B7B]"
                                  : "w-full h-full rounded-full bg-gray-400 dark:bg-[#7B7B7B]"
                              }`}
                            >
                              {item.label}
                            </div>
                          )}
                          <a
                            type="button"
                            className={`absolute bg-black dark:bg-[#000000] p-1.5 rounded-full ${
                              item.label === "Logo" ||
                              item.label === "Profile Picture"
                                ? "bottom-2 right-2"
                                : "top-2 right-2"
                            } z-10`}
                            onClick={() => handleEditClick(item.img, item.type)}
                          >
                            <Edit2Icon size={16} className="text-white" />
                          </a>
                          <input
                            type="file"
                            accept="image/*"
                            ref={item.ref}
                            onChange={(e) => handleImageUpload(e, item.type)}
                            className="hidden"
                          />
                        </div>
                      ))}
                    </div>
                    <div>
                      <label className="flex text-sm mb-2 text-[#000000] dark:text-[#FFFFFF] capitalize">
                        First Name
                      </label>
                      <Input
                        name="firstName"
                        value={profile.firstName}
                        onChange={handleChange}
                        className="bg-[#FAFAFA] dark:bg-[#373636] w-full border-none rounded-2xl h-[55px] text-black dark:text-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="flex text-sm mb-2 text-[#000000] dark:text-[#FFFFFF] capitalize">
                        Last Name
                      </label>
                      <Input
                        name="lastName"
                        value={profile.lastName}
                        onChange={handleChange}
                        className="bg-[#FAFAFA] dark:bg-[#373636] w-full border-none rounded-2xl h-[55px] text-black dark:text-white transition-colors"
                      />
                    </div>
                    <div className="relative">
                      <label className="flex text-sm mb-2 text-[#000000] dark:text-[#FFFFFF] capitalize">
                        Username
                      </label>

                      <Input
                        name="username"
                        value={profile.username}
                        readOnly
                        className="bg-[#E5E5E5] dark:bg-[#555] w-full border-none rounded-2xl h-[55px] pr-20 text-black dark:text-white cursor-not-allowed"
                      />

                      {/* Icons wrapper */}
                      <div className="absolute  top-1/2 right-3 transform -translate-y-1/2 flex items-center gap-2 mt-3">
                        <Copy
                          size={24}
                          className="bg-black p-1 rounded-md"
                          username={profile.username}
                        />
                        <a type="button" onClick={() => setShowQRModal(true)}>
                          <QrCode
                            size={24}
                            className="bg-black p-1 rounded-md"
                            username={profile.username}
                            profileImg={profileImg}
                            logoImg={logoImg}
                            bannerImg={bannerImg}
                          />
                        </a>
                      </div>
                    </div>

                    <div>
                      <label className="flex text-sm mb-2 text-[#000000] dark:text-[#FFFFFF] capitalize">
                        Bio
                      </label>
                      <Textarea
                        name="bio"
                        value={profile.bio}
                        onChange={handleChange}
                        className="bg-[#FAFAFA] dark:bg-[#373636] w-full border-none rounded-2xl h-[55px] text-black dark:text-white transition-colors"
                      />
                    </div>

                    <CustomAccordion
                      onBgChange={(v) => dispatch(setBg(v))}
                      onBlurChange={(v) => dispatch(setBlur(v))}
                      onTextColorChange={(v) => dispatch(setTextColor(v))}
                      onFontChange={(v) => dispatch(setFontFamily(v))}
                      backgroundInputRef={backgroundInputRef}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="links">
                  <LinksSection />
                </TabsContent>
                <TabsContent value="contact">
                  <ContactSection />
                </TabsContent>
                <TabsContent value="e-commerce">
                  <ECommerceSection />
                </TabsContent>
                <TabsContent value="media">
                  <MediaSection />
                </TabsContent>
                <button
                  onClick={handleUpdateProfile}
                  className="inside mt-4 p-2 ml-auto w-[120px] bg-purple-600 text-white hover:bg-purple-700 rounded-full transition-colors"
                >
                  Update
                </button>
              </div>
              <LivePreview />
            </div>
          </Tabs>
          {showQRModal && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
              <div className="w-full max-w-5xl mx-4 ml-70">
                <QRCustomizerScreen />
                <a
                  type="button"
                  className="absolute top-3 right-3 text-white text-2xl font-bold"
                  onClick={() => setShowQRModal(false)}
                >
                  ×
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
