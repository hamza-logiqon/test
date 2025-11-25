import { X } from "lucide-react";
import React, { useState } from "react";

export default function AddMedia({ onClose, onSave }) {
  const [productLink, setProductLink] = useState("");
  const [productTitle, setProductTitle] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productImage, setProductImage] = useState(null);

  const handleProductImageChange = (event) => {
    const file = event.target.files[0];
    setProductImage(URL.createObjectURL(file));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Product added:", {
      productLink,
      productTitle,
      productPrice,
      productImage,
    });
  };

  const handleCancel = () => {
    setProductLink("");
    setProductTitle("");
    setProductPrice("");
    setProductImage(null);
  };
  const handleSave = () => {
    const data = {
      productLink,
      productTitle,
      productPrice,
      productImage,
    };

    onSave(data);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[200]">
      <div
        className="w-[640px] relative rounded-2xl p-6 shadow-xl border
          bg-[#F5F5F5] dark:bg-[#505050] border-[#3A3A3A]"
      >
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-white transition"
          onClick={onClose}
        ></button>

        <h2 className="text-2xl font-semibold mb-6">Add Media</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col items-center">
            <input
              id="productImage"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleProductImageChange}
            />

            <label
              htmlFor="productImage"
              className="w-full h-50 border-2 border-dashed border-[#E0E6EF] 
                  rounded-md flex flex-col items-center justify-center cursor-pointer"
            >
              {productImage ? (
                <img
                  src={productImage}
                  alt="Product Preview"
                  className="h-full w-full object-cover rounded-md"
                />
              ) : (
                <div className="flex flex-col items-center">
                  <img src="/upload.svg" alt="" className="w-10 h-10 mb-2" />
                  <p className="text-sm text-white mb-2">
                    Drop your image here, or Browse
                  </p>
                  <div className="text-[#E0E6EF]">
                    <a
                      type="submit"
                      className="px-4 py-2 bg-none border border-[#E0E6EF] text-white rounded-md"
                    >
                      Browse
                    </a>
                  </div>
                </div>
              )}
            </label>
          </div>
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-gray-200 dark:bg-gray-700 text-black dark:text-white"
            >
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="ecommerceBtn px-5 py-2 rounded-full bg-black text-white"
            >
              Add Media
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
