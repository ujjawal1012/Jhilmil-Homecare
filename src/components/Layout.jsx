import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";

export default function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navLinks = [
    { path: "/", label: "Dashboard" },
    { path: "/patients", label: "Patients" },
    { path: "/services", label: "Services" },
    { path: "/bookings", label: "My Bookings" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-3">
              <Logo className="w-10 h-10" />
              <div>
                <h1 className="text-2xl font-bold text-blue-600 leading-none my-auto">Jhilmil Homecare</h1>
              </div>
            </Link>
            <nav className="hidden md:flex space-x-6">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                    isActive(link.path)
                      ? "text-blue-600 bg-blue-50"
                      : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            {/* Mobile menu button */}
            <div className="md:hidden">
              <select
                value={location.pathname}
                onChange={(e) => navigate(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg"
              >
                {navLinks.map(link => (
                  <option key={link.path} value={link.path}>
                    {link.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20">{children}</main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center space-y-2">
            <p className="text-gray-600 text-sm">
              © 2024 Jhilmil Homecare Services Limited. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs">
              <a 
                href="https://www.jhilmilhomecare.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition-colors"
              >
                www.jhilmilhomecare.com
              </a>
              {" • "}
              <span>Delhi NCR, Uttar Pradesh</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

