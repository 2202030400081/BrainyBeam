import React, { useState } from "react";

const ImageUploader = () => {
  const [image, setImage] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  // Handle file drop
  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // Handle drag over
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  // Handle drag leave
  const handleDragLeave = () => setDragOver(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`w-80 h-60 flex items-center justify-center border-2 border-dashed rounded-lg cursor-pointer transition
          ${dragOver ? "border-blue-500 bg-blue-50" : "border-gray-400 bg-white"}`}
      >
        {image ? (
          <img src={image} alt="Uploaded" className="max-h-full max-w-full object-contain rounded-md" />
        ) : (
          <p className="text-gray-500">Drag & Drop an Image Here</p>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;
