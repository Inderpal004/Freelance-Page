import React from 'react';
import { CheckCircle, DollarSign, Clock, Shield } from 'lucide-react';

const OurFeatures = () => {
  return (
    <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Features</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive platform with a range of powerful features that empower both freelancers and clients to achieve success.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div data-aos="fade-up" className="text-center p-2">
              <div className="bg-orange-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Custom Web Solutions</h3>
              <p className="text-gray-600 text-sm">Tailor-made websites built to match your brand and business goals.</p>
            </div>
            <div data-aos="fade-up" className="text-center p-2">
              <div className="bg-green-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Responsive & Fast</h3>
              <p className="text-gray-600 text-sm">Every site we build works seamlessly on desktop, tablet, and mobile.</p>
            </div>
            <div data-aos="fade-up" className="text-center p-2">
              <div className="bg-yellow-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Scalable & Secure</h3>
              <p className="text-gray-600 text-sm">Future-ready development with security best practices and clean code.</p>
            </div>
            <div data-aos="fade-up" className="text-center p-2">
              <div className="bg-purple-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Dedicated Support</h3>
              <p className="text-gray-600 text-sm">Work directly with our 5-member expert team for smooth project delivery.</p>
            </div>
          </div>
          <div className="text-center mt-8">
            <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
              Learn More →
            </button>
          </div>
        </div>
      </section>
  )
}

export default OurFeatures