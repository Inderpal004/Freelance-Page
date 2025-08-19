"use client";

import React from "react";
import { Star } from "lucide-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const Testimonials = () => {

  const testimonials = [
    {
      name: "Amit Sharma",
      role: "Founder of StartupCo",
      content:
        "The team delivered our e-commerce site faster than expected and with outstanding quality. Communication was smooth, and they handled revisions perfectly. Highly recommended!",
      avatar: "/api/placeholder/80/80",
    },
    {
      name: "Priya Verma",
      role: "CTO of TechWorld",
      content:
        "Web Solutions USA transformed our outdated website into a modern, fast, and scalable platform. The experience was seamless from start to finish.",
      avatar: "/api/placeholder/80/80",
    },
    {
      name: "Rahul Mehta",
      role: "CEO of InnovateHub",
      content:
        "Working with this team was a delight. Their professionalism, attention to detail, and problem-solving skills are unmatched.",
      avatar: "/api/placeholder/80/80",
    },
  ];


  let settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            What our Customers say
          </h2>
          <p className="text-gray-600">
            Get the latest stories from our community about the products that
            help us succeed together.
          </p>
        </div>
        <Slider {...settings}>
          {testimonials.map((testimonial, index) => {
            return (
              <div className="bg-white rounded-2xl shadow-lg p-8 relative transition-all duration-500">
                <div className="text-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-20 h-20 rounded-full mx-auto mb-4"
                  />
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">
                    {testimonial.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {testimonial.role}
                  </p>
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 italic">
                    "{testimonial.content}"
                  </p>
                </div>

                {/* Controls */}
                {/* <button
                  onClick={prevTestimonial}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button> */}
              </div>
            );
          })}
        </Slider>
      </div>
    </section>
  );
};

export default Testimonials;
