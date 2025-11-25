export default function getCroppedImg(imageSrc, pixelCrop, shape) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    img.onload = function () {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      // Define the width and height based on the shape
      if (shape === "oval") {
        // For oval, we multiply width by 2
        canvas.width = pixelCrop.width * 2;
        canvas.height = pixelCrop.height;
      } else {
        canvas.width = pixelCrop.width;
        canvas.height = pixelCrop.height;
      }

      // Clip circle or oval shape
      if (shape === "circle" || shape === "oval") {
        ctx.beginPath();
        ctx.ellipse(
          canvas.width / 2,  // x-axis (center)
          canvas.height / 2, // y-axis (center)
          canvas.width / 2,  // horizontal radius
          canvas.height / 2, // vertical radius
          0, 0, 2 * Math.PI   // full ellipse
        );
        ctx.clip();
      }

      // Draw the image into the canvas
      ctx.drawImage(
        img,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        canvas.width,
        canvas.height
      );

      try {
        resolve(canvas.toDataURL("image/jpeg"));
      } catch (e) {
        reject(e);
      }
    };

    img.onerror = (err) => reject(err);
  });
}
