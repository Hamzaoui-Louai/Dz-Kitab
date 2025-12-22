"use client"

import { useState } from "react"

export function Carousel({ title, description, books, buttonText, bgColor, textColor }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? books.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === books.length - 1 ? 0 : prev + 1))
  }

  // Display 3-4 books at a time depending on screen size
  const visibleBooks = []
  for (let i = 0; i < 4; i++) {
    visibleBooks.push(books[(currentIndex + i) % books.length])
  }

  return (
    <section className={`py-20 px-4 ${bgColor}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Left side - Text */}
          <div className="md:w-1/3 flex flex-col justify-center">
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${textColor}`}>{title}</h2>
            <p
              className={`text-lg mb-8 leading-relaxed ${textColor === "text-white" ? "text-gray-200" : "text-gray-700"}`}
            >
              {description}
            </p>
            <button className="bg-teal-500 hover:bg-teal-600 text-white font-bold py-3 px-8 rounded-lg w-fit transition">
              {buttonText}
            </button>
          </div>

          {/* Right side - Carousel */}
          <div className="md:w-2/3">
            {/* Books Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {visibleBooks.map((book, idx) => (
                <img
                  key={idx}
                  src={book || "/placeholder.svg"}
                  alt={`Book ${idx}`}
                  className="w-full h-auto rounded-lg shadow-lg object-cover hover:scale-105 transition-transform"
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex justify-center gap-4">
              <button
                onClick={handlePrev}
                className="bg-[#3B61EB] text-white p-3 rounded-full hover:bg-blue-700 transition"
                aria-label="Previous books"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNext}
                className="bg-[#3B61EB] text-white p-3 rounded-full hover:bg-blue-700 transition"
                aria-label="Next books"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



