import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";

const Header = () => {
     const slides = [
    {
      image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
      title: "Delicious Fastfoods",
      desc: "Taste the best handcrafted Fastfoods in town!",
    },
    {
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      title: "Fresh Salads",
      desc: "Healthy and refreshing salads for every meal just near your area!",
    },
    {
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
      title: "Sweet Desserts",
      desc: "Indulge yourself with finest desserts within your town!",
    },
  ];

  return (
    <header className="w-full h-[90vh]">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 4000 }}
        loop={true}
        className="w-full h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative w-full h-full flex items-center justify-center text-center"
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-black/50"></div>
              <div className="relative z-10 text-white px-6">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-2xl mb-6">{slide.desc}</p>
                <button className="btn btn-primary text-white px-6 py-3 rounded-lg font-semibold">
                  Explore More
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </header>
  );
};

export default Header;