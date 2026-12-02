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
        " Odit veniam ipsam tempore animi culpa? Cupiditate asperiores fuga eligendi -idexpedita.",
    },
    {
      title: "Images",
      imgSrc: "/features/image-manipulation.svg",
      imgAlt: "image mnipulation",
      description:
        " tempore animi culpa? Cupiditate asperiores fuga eligendi idexpedita.",
    },
    {
      title: "Barcode",
      imgSrc: "/features/barcode.svg",
      imgAlt: "barcode",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. adipisicing elit adipisicing elit.  ",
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
            640: { slidesPerView: 1, spaceBetween: 0 },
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
