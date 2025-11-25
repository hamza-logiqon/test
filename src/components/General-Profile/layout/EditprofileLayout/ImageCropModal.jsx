"use client";

import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Cropper from "react-easy-crop";
import getCroppedImg from "@/store/utils/cropImage";

export default function ImageCropModal({
  isOpen,
  onClose,
  image,
  shape, // from Redux (circle | square | oval)
  onCropComplete,
  onShapeChange, // updates Redux
}) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  // local copy so UI updates instantly when clicking buttons
  const [localShape, setLocalShape] = useState(shape);

  useEffect(() => {
    setLocalShape(shape);
  }, [shape]);

  const onCropCompleteInternal = useCallback((_, pixels) => {
    setCroppedAreaPixels(pixels);
  }, []);

  const handleSave = async () => {
    try {
      const croppedImage = await getCroppedImg(
        image,
        croppedAreaPixels,
        localShape
      );
      onCropComplete(croppedImage, localShape);
    } catch (e) {
      console.error(e);
    }
  };

  if (!isOpen) return null;

  // define aspect + cropShape clearly
  const aspect =
    localShape === "oval"
      ? 2 // wide rect for oval
      : 1; // circle & square are 1:1

  const cropShape = localShape === "circle" ? "round" : "rect";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-[360px] max-w-[90%] flex flex-col items-center gap-4 relative">
        {/* Cropper */}
        <div className="w-[300px] h-[300px] relative bg-gray-200 rounded-lg overflow-hidden">
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            aspect={aspect}
            cropShape={cropShape}
            showGrid={false}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropCompleteInternal}
          />
        </div>

        {/* Shape Buttons */}
        <div className="flex justify-center gap-2">
          {["circle", "oval", "square"].map((s) => (
            <button
              key={s}
              className={`px-3 py-1 rounded capitalize ${
                localShape === s ? "bg-black text-white" : "bg-gray-300"
              }`}
              onClick={() => {
                setLocalShape(s); // update popup immediately
                onShapeChange?.(s); // inform parent / Redux
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Zoom Slider */}
        <input
          type="range"
          min={1}
          max={3}
          step={0.1}
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
          className="w-full mt-2"
        />

        {/* Buttons */}
        <div className="flex gap-2 mt-4">
          <Button onClick={handleSave}>Crop</Button>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </div>

        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-600 hover:text-black"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
