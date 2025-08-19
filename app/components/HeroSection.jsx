import React from 'react'

const HeroSection = () => {
  return (
     <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Build Your Business with Our <span className="text-blue-600"> Expert Team</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                We’re a dedicated group of specialists in Web Development, Branding, and Digital Growth. With 5 years of combined experience, we help startups and businesses turn ideas into reality—on time, and within budget.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Let’s Work Together
                </button>
                <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                  See Our Work
                </button>
              </div>
            </div>
            <div data-aos="fade-left" className="relative">
              <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg p-4">
                <img
                  src="/banner.png"
                  alt="Happy freelancer"
                  className="w-full h-auto rounded-lg"
                />
              </div>
              {/* <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-lg p-4">
                <div className="text-2xl font-bold text-blue-600">$3,000+</div>
                <div className="text-sm text-gray-600">Earned this month</div>
              </div> */}
            </div>
          </div>
        </div>
      </section>
  )
}

export default HeroSection