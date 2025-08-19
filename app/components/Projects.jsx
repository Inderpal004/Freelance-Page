import React from 'react';
import { Building} from 'lucide-react';

 const projects = [
    { id: 1, image: "/api/placeholder/300/200", title: "Business Website Development",desc: "Crafted modern, responsive websites to establish strong online presence." },
    { id: 2, image: "/api/placeholder/300/200", title: "Business Website Development",desc: "Built scalable online stores with secure payment integration and custom features." },
    { id: 3, image: "/api/placeholder/300/200", title: "Portfolio & Personal Sites",desc: "Sleek, fast-loading sites that help professionals showcase their work." },
    { id: 4, image: "/api/placeholder/300/200", title: "Web App Development",desc: "Custom solutions for startups and businesses to manage operations online." },
  ];

const Projects = () => {
  return (
    <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Projects</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Showcasing our best work and successful project deliveries across various industries.
            </p>
            {/* <div className="flex justify-center space-x-2 mt-6">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium">All</button>
              <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors">Web</button>
              <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors">Mobile</button>
              <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors">Design</button>
            </div> */}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-w-4 aspect-h-3">
                  <div className="bg-gradient-to-br from-blue-100 to-purple-100 w-full h-48 flex items-center justify-center">
                    <div className="text-gray-500 text-center">
                      <div className="w-12 h-12 bg-white rounded-lg mx-auto mb-2 flex items-center justify-center">
                        <Building className="w-6 h-6" />
                      </div>
                      <p className="text-[16px] mb-1 text-gray-700 font-semibold">{project.title}</p>
                      <p className="text-sm">{project.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default Projects