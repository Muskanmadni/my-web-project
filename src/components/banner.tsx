"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

export default function PromoSlider() {
  return (
    <div className="w-full bg-black text-white">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 10000 }}
        loop={true}
        className="w-full h-[300px] md:h-[400px]"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 h-full">
            {/* Text Section */}
            <div className="text-left">
              <img src="/apple-logo.png" alt="Apple" className="w-6 mb-2" />
              <p className="text-sm">iPhone 14 Series</p>
              <h2 className="text-2xl md:text-4xl font-bold my-2">Up to 10% off Voucher</h2>
              <button className="mt-4 px-6 py-2 bg-white text-black rounded-full hover:bg-gray-300 transition">
                Shop Now →
              </button>
            </div>

            {/* Image Section */}
            <img
              src="/iphone-banner.png"
              alt="iPhone"
              className="w-[200px] md:w-[300px]"
            />
          </div>
        </SwiperSlide>

        {/* Add more slides if needed */}
        <SwiperSlide>
          <div className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 h-full">
            <div className="text-left">
              <img src="/apple-logo.png" alt="Apple" className="w-6 mb-2" />
              <p className="text-sm">iPhone 14 Pro Max</p>
              <h2 className="text-2xl md:text-4xl font-bold my-2">Save Big – 10% Discount</h2>
              <button className="mt-4 px-6 py-2 bg-white text-black rounded-full hover:bg-gray-300 transition">
                Shop Now →
              </button>
            </div>
            <img
              src="/iphone-banner.png"
              alt="iPhone"
              className="w-[200px] md:w-[300px]"
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
