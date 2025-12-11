import { Link } from "react-router-dom";
import { HiArrowRight } from "react-icons/hi";
import { FiUsers, FiActivity, FiPackage } from "react-icons/fi";
import Card from "../components/Card";
import { mockPatients, mockServices } from "../data/mockData";

export default function Dashboard() {
  const activePatients = mockPatients.filter(p => p.status === "Active").length;
  const totalPatients = mockPatients.length;
  const totalServices = mockServices.length;
  const popularServices = mockServices.filter(s => s.category === "Popular").length;
  const recommendedServices = mockServices.filter(s => s.category === "Recommended").length;
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Jhilmil Homecare Dashboard
        </h1>
        <p className="text-gray-600 mb-8">
          Compassionate Care at Home
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Patients Summary */}
          <Card>
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-semibold text-gray-800">Patients Summary</h2>
              <Link 
                to="/patients"
                className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                View All <HiArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                <span className="text-gray-700">Total Patients</span>
                <span className="text-3xl font-bold text-blue-600">{totalPatients}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                <span className="text-gray-700">Active Patients</span>
                <span className="text-3xl font-bold text-green-600">{activePatients}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Inactive Patients</span>
                <span className="text-3xl font-bold text-gray-600">{totalPatients - activePatients}</span>
              </div>
            </div>
          </Card>

          {/* Services Summary */}
          <Card>
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-semibold text-gray-800">Services Summary</h2>
              <Link 
                to="/services"
                className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
              >
                View All <HiArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                <span className="text-gray-700">Total Services</span>
                <span className="text-3xl font-bold text-purple-600">{totalServices}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-orange-50 rounded-lg">
                <span className="text-gray-700">Popular Services</span>
                <span className="text-3xl font-bold text-orange-600">{popularServices}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-indigo-50 rounded-lg">
                <span className="text-gray-700">Recommended Services</span>
                <span className="text-3xl font-bold text-indigo-600">
                {recommendedServices}
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <Card>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                to="/patients"
                className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-center flex flex-col items-center gap-2"
              >
                <FiUsers className="w-8 h-8 text-blue-600" />
                <div className="text-blue-600 font-semibold">View Patients</div>
              </Link>
              <Link
                to="/services"
                className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-center flex flex-col items-center gap-2"
              >
                <FiPackage className="w-8 h-8 text-green-600" />
                <div className="text-green-600 font-semibold">Browse Services</div>
              </Link>
              <Link
                to="/bookings"
                className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-center flex flex-col items-center gap-2"
              >
                <FiActivity className="w-8 h-8 text-purple-600" />
                <div className="text-purple-600 font-semibold">My Bookings</div>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

