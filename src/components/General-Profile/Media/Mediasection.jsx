"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Eye, Pencil, Trash2, Instagram } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../ui/accordion";
import {
  addMedia,
  addProduct,
  setMediaLayout,
  setProductLayout,
  setcustomColorCustomization,
} from "@/app/stores/slices/profileSlice";
import AddMedia from "./AddMedia";

export default function MediaSection() {
  const [showAddProductPopup, setShowAddProductPopup] = useState(false);
  const [activeTab, setActiveTab] = useState("background");
  const [buttonTab, setButtonTab] = useState("background");
  const [showColorPicker, setShowColorPicker] = useState(false);
  const dispatch = useDispatch();
  const mediaLayout = useSelector((state) => state.profile.mediaLayout);
  const medias = useSelector((state) => state.profile.medias);

  console.log("Products:", medias);

  const handleSaveProduct = (productData) => {
    dispatch(addMedia(productData));
    dispatch(setMediaLayout("carousel"));
    setShowAddProductPopup(false);
  };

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

  // Layout preview renderer
  const layoutPreviews = [
    {
      id: "carousel",
      label: "Carousel",
      render: () => (
        <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex flex-col items-center justify-center p-1 text-white">
          {medias[0] ? (
            <>
              <img
                src={medias[0].productImage}
                alt=""
                className="w-6 h-6 mb-0.5"
              />
            </>
          ) : (
            <Instagram className="w-5 h-5 text-white/60" />
          )}
        </div>
      ),
    },
    {
      id: "card",
      label: "Card",
      render: () => (
        <div className="w-14 h-14 bg-white/10 rounded-xl p-1 flex flex-col items-start gap-1 text-white">
          {medias[0] ? (
            <>
              <img
                src={medias[0].productImage}
                alt=""
                className="w-6 h-6 rounded"
              />
            </>
          ) : (
            <Instagram className="w-5 h-5 text-white/60" />
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-10 w-full max-w-[1100px] mx-auto">
      {/* Top Card */}
      <div className="flex flex-col  dark:bg-[#303030] bg-[#F5F5F5] rounded-2xl px-6 py-4 border border-[#C0C0C017] w-full max-w-[700px]">
        <h2 className="dark:text-white text-black text-[16px] font-bold">
          Manage Media
        </h2>
        <div className="flex items-center justify-between w-full">
          <p className="dark:text-white text-black opacity-70 text-[15px]">
            Add or Edit Media
          </p>
          <a
            type="button"
            onClick={() => setShowAddProductPopup(true)}
            className="bg-black h-11 text-white text-sm px-4 py-3 rounded-3xl"
          >
            + Add Media
          </a>
        </div>
      </div>

      {/* Products List */}
      {medias.length > 0 && (
        <div className="space-y-4">
          {medias.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between w-full max-w-[700px] gap-4 p-4 rounded-2xl bg-[#F5F5F5] dark:bg-[#3F3F3F]"
            >
              {/* Product Image */}
              <img
                src={item.productImage}
                className="w-25 h-25 rounded-md object-cover"
                alt=""
              />
            </div>
          ))}
        </div>
      )}
      {medias.length > 0 && (
        <Accordion type="single" collapsible>
          <AccordionItem value="ecommerce-product-custom">
            <AccordionTrigger>Media Customization</AccordionTrigger>
            <AccordionContent>
              <div className="dark:bg-[#303030] bg-white rounded-2xl p-4 sm:p-6 border border-[#C0C0C017]">
                <div className="flex flex-col gap-0 dark:bg-[#3F3F3F] p-4 rounded-2xl">
                  <h2 className="text-black dark:text-white mb-2">
                    Select Product Layout
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {layoutPreviews.map((l) => (
                      <div
                        key={l.id}
                        onClick={() => dispatch(setMediaLayout(l.id))}
                        className={`cursor-pointer rounded-[11px] p-1 transition-all border ${
                          mediaLayout === l.id
                            ? "border-2 border-black dark:border-white shadow-lg"
                            : "border-transparent"
                        } flex justify-center items-center`}
                      >
                        {l.id === "carousel" && medias && medias.length > 0 && (
                          <div className="flex flex-col items-center justify-center gap-1 w-full">
                            <div className="flex gap-3 sm:gap-5 rounded-[11px] w-full sm:w-[150px] dark:bg-[#2A2A2A] bg-[#FFFFFF] sm:p-2">
                              {medias.slice(0, 4).map((product) => (
                                <div
                                  key={product.id || product.productTitle}
                                  className="rounded-lg flex flex-col items-center justify-center min-w-[30px]"
                                >
                                  <img
                                    src={product.productImage}
                                    alt={product.productTitle}
                                    className="w-8 h-8 object-cover rounded"
                                  />
                                  <span className="text-[8px] mt-1 text-white text-center truncate">
                                    {product.productTitle}
                                  </span>
                                </div>
                              ))}
                            </div>
                            <span className="text-[16px] mt-1 text-white text-center truncate">
                              {l.label}
                            </span>
                          </div>
                        )}

                        {l.id === "card" && medias && medias.length > 0 && (
                          <div className="flex flex-col items-center gap-1 w-full">
                            <div className="flex gap-3 sm:gap-5 mt-2 rounded-[11px] w-full sm:w-[150px] dark:bg-[#2A2A2A] bg-[#FFFFFF] sm:p-2">
                              <div className="flex flex-col gap-2 mt-2 w-full">
                                {medias.slice(0, 4).map((product) => (
                                  <div
                                    key={product.id || product.productTitle}
                                    className="flex items-center gap-2"
                                  >
                                    <img
                                      src={product.productImage}
                                      alt={product.productTitle}
                                      className="w-6 h-6 rounded object-cover"
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>
                            <span className="text-[16px] mt-1 text-white text-center truncate">
                              {l.label}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      )}

      {/* Add Product Popup */}
      {showAddProductPopup && (
        <AddMedia
          onClose={() => setShowAddProductPopup(false)}
          onSave={handleSaveProduct}
        />
      )}
    </div>
  );
}
