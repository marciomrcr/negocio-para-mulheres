"use client";

import Image from "next/image";
import React, { useState } from "react";

const images: string[] = [
  "/shoe1.jpg",
  "/shoe2.jpg",
  "/shoe3.jpg",
  "/shoe4.jpg",
];

export const Gallery: React.FC = () => {
  const [mainImage, setMainImage] = useState<string>(images[0]);

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="w-full max-w-3xl">
        <Image
          src={mainImage}
          width={800}
          height={600}
          className="w-full rounded-lg"
          alt="Main Image"
        />
      </div>
      <div className="grid grid-cols-4 max-w-3xl gap-4">
        {images.map((img, idx) => (
          <Image
            key={img}
            src={img}
            width={200}
            height={150}
            className="thumb rounded-lg md:h-24 h-14 object-cover cursor-pointer hover:opacity-80"
            alt={`Thumb ${idx + 1}`}
            onClick={() => setMainImage(img)}
          />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
