"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type Props = {
  images: { url: string; alt: string }[];
};

const ProjectSlideshow = ({ images }: Props) => {
  return (
    // Fixed height container (h-64 on mobile, h-80 on desktop)
    <div className="w-full h-64 md:h-80 relative rounded-xl overflow-hidden bg-navy-900 border border-navy-700">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        className="w-full h-full"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index} className="relative w-full h-full bg-navy-900 flex items-center justify-center">
            <Image
              src={image.url}
              alt={image.alt}
              fill
              // CHANGE 1: 'object-contain' ensures the whole image is visible (no zooming/cropping)
              className="object-contain" 
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={index === 0} 
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProjectSlideshow;