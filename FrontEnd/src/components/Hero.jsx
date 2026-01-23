"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
const carouselImages = [
  {
    id: 1,
    src: "/images/carousel-201.png",
    alt: "The site number #1 in algeria",
  },
  {
    id: 2,
    src: "/images/carousel-202.png",
    alt: "Potter Heads - Harry Potter collection",
  },
  {
    id: 3,
    src: "/images/carousel-203.png",
    alt: "Cyber security unlocked",
  },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const [slideOffset, setSlideOffset] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [clickedArrow, setClickedArrow] = useState(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleNextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setClickedArrow("next");
    setSlideOffset(-100);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
      setSlideOffset(0);
      setIsTransitioning(false);
      setClickedArrow(null);
    }, 700);
  };

  const handlePrevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setClickedArrow("prev");
    setSlideOffset(100);
    setTimeout(() => {
      setCurrentSlide(
        (prev) => (prev - 1 + carouselImages.length) % carouselImages.length
      );
      setSlideOffset(0);
      setIsTransitioning(false);
      setClickedArrow(null);
    }, 700);
  };

  if (!isClient) {
    return null;
  }

  const prevSlide =
    (currentSlide - 1 + carouselImages.length) % carouselImages.length;
  const nextSlide = (currentSlide + 1) % carouselImages.length;

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-black mb-6">
          Hurry and join readers community!
        </h1>

        <p className="text-lg text-gray-700 mb-16 leading-relaxed max-w-2xl mx-auto">
          Every book holds more than words — it holds a journey.
          <br />
          Join DZ-Kitab, give stories a second life
          <br />
          and help another reader find their next inspiration.
        </p>

        <div className="flex flex-col items-center justify-center">
          <div className="relative w-full max-w-6xl h-96 md:h-screen-1/2 rounded-2xl overflow-hidden shadow-lg mb-8 bg-gray-100">
            <div
              className={`flex h-full ${
                isTransitioning
                  ? "transition-transform duration-700 ease-in-out"
                  : ""
              }`}
              style={{
                transform: `translateX(${slideOffset}%)`,
              }}
            >
              {/* Image précédente */}
              <img
                src={carouselImages[prevSlide].src || "/placeholder.svg"}
                alt={carouselImages[prevSlide].alt}
                className="w-full h-full object-contain flex-shrink-0"
              />

              {/* Image actuelle */}
              <img
                src={carouselImages[currentSlide].src || "/placeholder.svg"}
                alt={carouselImages[currentSlide].alt}
                className="w-full h-full object-contain flex-shrink-0"
              />

              {/* Image suivante */}
              <img
                src={carouselImages[nextSlide].src || "/placeholder.svg"}
                alt={carouselImages[nextSlide].alt}
                className="w-full h-full object-contain flex-shrink-0"
              />
            </div>
          </div>

          {/* Arrow Buttons Below Image */}
          <div className="flex items-center justify-center gap-12 mt-8">
            <button
              onClick={handlePrevSlide}
              disabled={isTransitioning}
              className={`flex items-center justify-center w-12 h-12 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-all duration-200 ${
                clickedArrow === "prev" ? "opacity-50 scale-95" : "opacity-100"
              }`}
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Slide indicators */}
            <div className="flex justify-center gap-2">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (!isTransitioning && index !== currentSlide) {
                      setIsTransitioning(true);
                      const offset = index > currentSlide ? -100 : 100;
                      setSlideOffset(offset);
                      setTimeout(() => {
                        setCurrentSlide(index);
                        setSlideOffset(0);
                        setIsTransitioning(false);
                        setClickedArrow(null);
                      }, 700);
                    }
                  }}
                  disabled={isTransitioning}
                  className={`w-3 h-3 rounded-full transition-colors duration-300 disabled:opacity-50 ${
                    index === currentSlide ? "bg-blue-500" : "bg-gray-300"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNextSlide}
              disabled={isTransitioning}
              className={`flex items-center justify-center w-12 h-12 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-all duration-200 ${
                clickedArrow === "next" ? "opacity-50 scale-95" : "opacity-100"
              }`}
              aria-label="Next slide"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <Link
            to="/announcements"
            className="mt-12 px-12 py-4 bg-blue-500 text-white font-semibold text-lg rounded-lg hover:bg-blue-600 transition-colors duration-200"
          >
            Get Started!
          </Link>
        </div>
      </div>
    </section>
  );
}
