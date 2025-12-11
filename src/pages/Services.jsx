import { useState } from "react";
import { FiCalendar } from "react-icons/fi";
import { mockServices } from "../data/mockData";
import Card from "../components/Card";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

export default function Services() {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const navigate = useNavigate();

  const categories = ["All", "Popular", "Recommended"];

  const filteredServices = mockServices.filter(service => {
    if (categoryFilter === "All") return true;
    return service.category === categoryFilter;
  });
console.log("filteredServices");
  const handleBookService = (service) => {
    navigate("/booking");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Our Services</h1>
        <p className="text-gray-600 mb-8">Comprehensive homecare services tailored to your needs</p>

        {/* Category Filter Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setCategoryFilter(category)}
              className={`px-6 py-2 rounded-lg font-medium transition-colors cursor-pointer ${
                categoryFilter === category
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredServices.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No services found in this category.</p>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map(service => (
              <Card key={service.id} className="flex flex-col">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.name}</h3>
                <p className="text-gray-600 mb-4 flex-grow">{service.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-700">
                    <span className="font-medium mr-2">Duration:</span>
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <span className="font-medium mr-2">Cost:</span>
                    <span className="text-green-600 font-semibold">{service.costRange}</span>
                  </div>
                  <div className="mt-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      service.category === "Popular"
                        ? "bg-orange-100 text-orange-800"
                        : service.category === "Recommended"
                        ? "bg-indigo-100 text-indigo-800"
                        : "bg-gray-100 text-gray-800"
                    }`}>
                      {service.category}
                    </span>
                  </div>
                </div>
                <Button
                  variant="primary"
                  className="w-full mt-auto flex items-center justify-center gap-2 cursor-pointer"
                  onClick={() => handleBookService(service)}
                >
                  <FiCalendar className="w-4 h-4" />
                  Book This Service
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

