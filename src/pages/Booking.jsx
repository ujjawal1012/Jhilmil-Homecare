import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { mockServices } from "../data/mockData";
import Card from "../components/Card";
import Button from "../components/Button";
import CustomDropdown from "../components/CustomDropdown";
import Toast from "../components/Toast";
import DatePicker from "../components/DatePicker";

export default function Booking() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    patientName: "",
    serviceId: "",
    visitDate: "",
    contactNumber: "",
    address: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.patientName.trim()) {
      newErrors.patientName = "Patient name is required";
    }

    if (!formData.serviceId) {
      newErrors.serviceId = "Please select a service";
    }

    if (!formData.visitDate) {
      newErrors.visitDate = "Visit date is required";
    } else {
      const selectedDate = new Date(formData.visitDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.visitDate = "Visit date cannot be in the past";
      }
    }

    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = "Contact number is required";
    } else if (!/^\d+$/.test(formData.contactNumber)) {
      newErrors.contactNumber = "Contact number must contain only digits";
    } else if (
      formData.contactNumber.length < 10 ||
      formData.contactNumber.length > 15
    ) {
      newErrors.contactNumber = "Contact number must be  10 digits";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const booking = {
        id: Date.now(),
        ...formData,
        serviceName:
          mockServices.find((s) => s.id === parseInt(formData.serviceId))
            ?.name || "",
        bookingDate: new Date().toISOString().split("T")[0],
      };

      // Save to localStorage
      const existingBookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
      );
      existingBookings.push(booking);
      localStorage.setItem("bookings", JSON.stringify(existingBookings));

      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Reset form after showing toast
      setFormData({
        patientName: "",
        serviceId: "",
        visitDate: "",
        contactNumber: "",
        address: "",
      });
    }, 1000);
  };

  return (
    <>
      <Toast
        isVisible={submitSuccess}
        message="Booking Successful!  We will contact you soon."
        type="success"
        onClose={() => setSubmitSuccess(false)}
      />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-2xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Book a Service
          </h1>
          <p className="text-gray-600 mb-8">
            Fill in the details to book a homecare service
          </p>

          <Card>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Patient Name */}
              <div>
                <label
                  htmlFor="patientName"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Name of Patient <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="patientName"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg ${
                    errors.patientName ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter patient's full name"
                />
                {errors.patientName && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.patientName}
                  </p>
                )}
              </div>

              {/* Service Selection */}
              <div>
                <CustomDropdown
                  label={
                    <>
                      Select Service <span className="text-red-500">*</span>
                    </>
                  }
                  options={[
                    { value: "", label: "-- Select a service --" },
                    ...mockServices.map((service) => ({
                      value: service.id.toString(),
                      label: service.name,
                    })),
                  ]}
                  value={formData.serviceId}
                  onChange={(value) => {
                    setFormData((prev) => ({ ...prev, serviceId: value }));
                    if (errors.serviceId) {
                      setErrors((prev) => ({ ...prev, serviceId: "" }));
                    }
                  }}
                  placeholder="-- Select a service --"
                  error={errors.serviceId}
                />
              </div>

            {/* Visit Date */}
            <DatePicker
              label={
                <>
                  Preferred Visit Date <span className="text-red-500">*</span>
                </>
              }
              value={formData.visitDate}
              onChange={(value) => {
                setFormData(prev => ({ ...prev, visitDate: value }));
                if (errors.visitDate) {
                  setErrors(prev => ({ ...prev, visitDate: "" }));
                }
              }}
              minDate={new Date().toISOString().split("T")[0]}
              placeholder="Select preferred visit date"
              error={errors.visitDate}
            />

              {/* Contact Number */}
              <div>
                <label
                  htmlFor="contactNumber"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Contact Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="contactNumber"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg ${
                    errors.contactNumber ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter contact number"
                />
                {errors.contactNumber && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.contactNumber}
                  </p>
                )}
              </div>

              {/* Address */}
              <div>
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={4}
                  className={`w-full px-4 py-2 border rounded-lg ${
                    errors.address ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter complete address"
                />
                {errors.address && (
                  <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting}
                  className="flex-1 cursor-pointer"
                >
                  {isSubmitting ? "Submitting..." : "Submit Booking"}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => navigate("/services")}
                  className="cursor-pointer"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </>
  );
}
