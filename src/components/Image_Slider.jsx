
import React, { useState, useEffect } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

export default function Image_Slider() {

  // Slider images and content
  const slides = [
  {
    image: '/slider/slide1.jpg',
    title: 'Discover the Beauty of Lord Buddha',
    description: 'Experience the spiritual beauty and peaceful atmosphere of Sri Lanka.',
  },
  {
    image: '/slider/slide2.jpg',
    title: 'Wildlife Adventure in Kumana',
    description: 'Discover Sri Lanka’s incredible wildlife and natural beauty.',
  },
  {
    image: '/slider/slide3.jpg',
    title: 'Explore the Beautiful Coastline',
    description: 'Enjoy breathtaking ocean views and unforgettable coastal experiences.',
  },
  {
    image: '/slider/slide4.jpg',
    title: 'Meet the Giants of Sri Lanka',
    description: 'Experience unforgettable elephant encounters in the wild.',
  },
]

  // Current slide state
  const [currentSlide, setCurrentSlide] = useState(0)

  // Automatically change images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)  /* prev – Previous slide index....... % – Modulo operator(MOD)...... slides.length=4*/
    }, 5000)

    return () => clearInterval(interval)
  }, [slides.length])

  // Previous slide
  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    )
  }

  // Next slide
  const nextSlide = () => {
    setCurrentSlide((prev) =>
      (prev + 1) % slides.length
    )
  }

  return (
    <section className="relative w-full h-[350px] sm:h-[450px] lg:h-[600px] overflow-hidden">h-[350px]	{/* Height is 350px by default.......   sm:h-[450px]-	Height becomes 450px at 640px and above...   lg:h-[600px]-	Height becomes 600px at 1024px and above. */}

      {/* Slider Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${/* inset-0 – Sets all four edges to zero. */
            currentSlide === index
              ? 'opacity-100'  /* If they match, display the image. */
              : 'opacity-0'   /* If they don't match, make it transparent. */
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />

          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

          {/* Slider Content */}
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6"> {/*  inset-0	Covers the entire image */}

            <h1 className="text-white text-3xl sm:text-5xl lg:text-6xl font-bold mb-5">{/* sm:text-5xl – Larger font on small screens and above.....  lg:text-6xl – Larger font on large screens. */}
              {slide.title}
            </h1>

            <p className="text-white text-sm sm:text-lg max-w-2xl mb-7">
              {slide.description}
            </p>

            <button className="bg-accent text-white px-7 py-3 rounded-full font-semibold hover:bg-primary transition duration-300">
              Explore More
            </button>

          </div>
        </div>
      ))}

      {/* Previous Button */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/30 hover:bg-white text-white hover:text-primary p-3 rounded-full transition"
      >
        <FiChevronLeft size={28} />
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/30 hover:bg-white text-white hover:text-primary p-3 rounded-full transition"
      >
        <FiChevronRight size={28} />
      </button>

      {/* Slider Dots */}
      <div className="absolute bottom-6 left-0 right-0 z-10 flex justify-center gap-3">

        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-3 rounded-full transition-all duration-300 ${
              currentSlide === index
                ? 'bg-accent w-8'
                : 'bg-white/70 w-3'
            }`}
          />
        ))}

      </div>

    </section>
  )
}
