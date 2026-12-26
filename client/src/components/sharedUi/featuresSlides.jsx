import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { FeaturesCard } from "./cards";
function FeaturesSlides() {
  const features = [
    {
      title: "Qrcode",
      imgSrc: "/features/qr-code.svg",
      imgAlt: "qr-code",
      description:
        "Create and scan qrcodes all in one place with ease with just a few clicks. ",
    },
    {
      title: "Images",
      imgSrc: "/features/image-manipulation.svg",
      imgAlt: "image mnipulation",
      description:
        "Resize images to various sizes, convert image format to various formats and enhance them.",
    },
    {
      title: "Barcode",
      imgSrc: "/features/barcode.svg",
      imgAlt: "barcode",
      description:
        "Create barcodes for your use cases in various formats such as png ans svgs  ",
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-8 my-2 ">
      <div className="rounded-2xl sm:col-start-2 sm:col-span-6 ">
        <Swiper
          pagination={{ clickable: true }}
          modules={[Navigation, Pagination]}
          breakpoints={{
            360: { slidesPerView: 1, spaceBetween: 0 },
            480: { slidesPerView: 1, spaceBetween: 0 },
            640: { slidesPerView: 2, spaceBetween: 0 },
            768: { slidesPerView: 2, spaceBetween: 0 },
            1024: { slidesPerView: 3, spaceBetween: 0 },
            1280: { slidesPerView: 3, spaceBetween: 0 },
          }}
        >
          {features.map((feature) => (
            <SwiperSlide>
              <FeaturesCard
                title={feature.title}
                imgSrc={feature.imgSrc}
                imgAlt={feature.imgAlt}
                description={feature.description}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default FeaturesSlides;
