import React from 'react';
import { Users, Building, Globe, Shield} from 'lucide-react';

const Services = () => {
  return (
    <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our experts team will get your business for a sustainable competitive advantage and to perform at the highest standards.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div data-aos="fade-right" className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-200 cursor-pointer">
              <div  className="flex items-start space-x-4">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Website Development</h3>
                  <p className="text-gray-600 text-sm">From business websites to complex platforms, we build with performance and scalability in mind.</p>
                </div>
              </div>
            </div>
            <div data-aos="fade-left" className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-200 cursor-pointer">
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">E-Commerce Solutions</h3>
                  <p className="text-gray-600 text-sm">Robust online stores with payment integration, product management, and user-friendly design.</p>
                </div>
              </div>
            </div>
            <div data-aos="fade-right" className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-200 cursor-pointer">
              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Globe className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">UI/UX Implementation</h3>
                  <p className="text-gray-600 text-sm">Transform your designs into interactive, responsive, and user-friendly websites.</p>
                </div>
              </div>
            </div>
            <div data-aos="fade-left" className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow duration-200 cursor-pointer">
              <div className="flex items-start space-x-4">
                <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Website Maintenance</h3>
                  <p className="text-gray-600 text-sm">Ongoing updates, security monitoring, and performance optimization to keep your site running smoothly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Services