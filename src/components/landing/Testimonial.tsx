/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { LANDING_COPY } from "@/src/data/wajobabLandingData";
import { Button } from "@/src/elements/ui/button";
import { getInitials } from "@/src/utils";
import { ArrowLeft, Star } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import React, { useRef } from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Images from "../../shared/Image";
import { TestimonialProps } from "../../types/landingPage";
import { useLandingLocale } from "./LandingLocaleContext";

const Testimonial: React.FC<TestimonialProps> = ({ data }) => {
  const swiperRef = useRef<any>(null);
  const prefersReducedMotion = useReducedMotion();
  const { pick } = useLandingLocale();

  const dbTestimonials = (data?.testimonials || [])
    .map((item) => item._id)
    .filter((item): item is any => !!item && typeof item === "object");

  const items =
    dbTestimonials.length > 0
      ? dbTestimonials.map((t) => ({
          user_name: t.user_name,
          user_post: t.user_post,
          description: t.description,
          rating: t.rating || 5,
          user_image: t.user_image,
        }))
      : LANDING_COPY.testimonials.items.map((t) => ({
          user_name: t.user_name,
          user_post: pick(t.user_post),
          description: pick(t.description),
          rating: t.rating,
          user_image: "",
        }));

  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-slate-50/70 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="inline-block text-xs font-bold text-primary bg-primary/10 px-4 py-1.5 rounded-full mb-4">
            {pick(LANDING_COPY.testimonials.badge)}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-black text-(--landing-text-dark) leading-tight">
            {pick(LANDING_COPY.testimonials.title)}
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden sm:block">
            <Button
              variant="unstyled"
              onClick={() => swiperRef.current?.slidePrev()}
              className="absolute left-0 top-[calc(50%-28px)] -translate-y-1/2 -translate-x-3 z-20 flex items-center justify-center w-11 h-11 rounded-full bg-white border border-slate-200 shadow-md hover:border-primary/40 transition-all cursor-pointer"
              aria-label="Previous"
            >
              <ArrowLeft size={18} className="text-slate-700" />
            </Button>
            <Button
              variant="unstyled"
              onClick={() => swiperRef.current?.slideNext()}
              className="absolute right-0 top-[calc(50%-28px)] -translate-y-1/2 translate-x-3 z-20 flex items-center justify-center w-11 h-11 rounded-full bg-white border border-slate-200 shadow-md hover:border-primary/40 transition-all cursor-pointer"
              aria-label="Next"
            >
              <ArrowLeft size={18} className="rotate-180 text-slate-700" />
            </Button>
          </div>

          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            modules={[Autoplay, Navigation, Pagination]}
            centeredSlides={true}
            loop={items.length > 2}
            grabCursor={true}
            autoplay={{ delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true, dynamicBullets: true }}
            className="pb-14!"
            breakpoints={{
              320: { slidesPerView: 1.08, spaceBetween: 16, centeredSlides: true },
              640: { slidesPerView: 2, spaceBetween: 24, centeredSlides: false },
              1024: { slidesPerView: 3, spaceBetween: 28, centeredSlides: true },
            }}
          >
            {items.map((item, idx) => (
              <SwiperSlide key={idx} className="h-auto! py-2">
                {({ isActive }) => (
                  <div
                    className={`flex flex-col h-full bg-white rounded-2xl p-7 border transition-all duration-400 ${
                      isActive
                        ? "border-primary/30 shadow-xl shadow-primary/5"
                        : "border-slate-200/80 shadow-sm opacity-85"
                    }`}
                  >
                    <div className="flex items-center gap-0.5 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={15}
                          className={
                            i < Math.round(item.rating || 5)
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-200 fill-slate-200"
                          }
                        />
                      ))}
                    </div>

                    <p className="text-slate-600 leading-relaxed text-sm flex-1 mb-6">
                      &ldquo;{item.description}&rdquo;
                    </p>

                    <div className="h-px bg-slate-100 w-full mb-5" />

                    <div className="flex items-center gap-3">
                      {item.user_image ? (
                        <Images
                          src={item.user_image}
                          alt={item.user_name}
                          className="w-11 h-11 rounded-full object-cover shrink-0 border-2 border-white shadow"
                          width={44}
                          height={44}
                          unoptimized
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-full bg-primary/10 text-primary font-black text-sm flex items-center justify-center shrink-0">
                          {getInitials(item.user_name)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h4 className="font-bold text-(--landing-text-dark) text-sm truncate">
                          {item.user_name}
                        </h4>
                        {item.user_post && (
                          <p className="text-xs text-slate-500 truncate">{item.user_post}</p>
                        )}
                      </div>
                      <span className="ml-auto shrink-0 text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                        Verified
                      </span>
                    </div>
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
