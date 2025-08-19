import { Star } from "lucide-react";
import React from "react";

const FeaturesAgents = () => {
  const agents = [
    {
      name: "Inderpal Singh",
      role: "Frontend Web Developer",
      email: "inderpal.websolutionsusa@gmail.com",
      avatar: "/api/placeholder/80/80",
      rating: 4.9,
    },
    {
      name: "Aman Kumar",
      role: "Backend Developer",
      email: "aman.websolutionsusa@gmail.com",
      avatar: "/api/placeholder/80/80",
      rating: 4.8,
    },
    {
      name: "Unkown",
      role: "BDE & Marketing",
      email: "unkown.websolutionsusa@gmail.com",
      avatar: "/api/placeholder/80/80",
      rating: 4.9,
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Our Expert Team
          </h2>
          <p className="text-gray-600">
            Meet our outstanding talent community.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {agents.map((agent, index) => (
            <div 
            data-aos="fade-up"
              key={index}
              className="text-center bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <img
                src={agent.avatar}
                alt={agent.name}
                className="w-20 h-20 rounded-full mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-900 mb-1">
                {agent.name}
              </h3>
              <p className="text-gray-600 mb-2">{agent.role}</p>
              <div className="flex justify-center items-center mb-3">
                <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                <span className="text-gray-700 font-medium">
                  {agent.rating}
                </span>
              </div>
              <a
                href={`mailto:${agent.email}`}
                className="text-blue-600 hover:text-blue-700 transition-colors"
              >
                {agent.email}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesAgents;
