import React from 'react';
import { Users, Building, Globe} from 'lucide-react';

const Features = () => {
  return (
    <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div data-aos="fade-up" className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Grow Smarter, Faster</h3>
              <p className="text-gray-600">Expand your business with tailored solutions in design, development, and digital strategy.</p>
            </div>
            <div data-aos="fade-up" className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Work With a Dedicated Team</h3>
              <p className="text-gray-600">Get the benefit of expert team—aligned with your goals, processes, and vision.</p>
            </div>
            <div data-aos="fade-up" className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">On-Time, Every Time</h3>
              <p className="text-gray-600">We use proven workflows to ensure your projects hit deadlines without compromising quality.</p>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Features