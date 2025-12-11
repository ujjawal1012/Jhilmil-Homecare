import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiClipboard, FiTrash2 } from "react-icons/fi";
import Card from "../components/Card";
import Button from "../components/Button";
import ConfirmDialog from "../components/ConfirmDialog";

export default function MyBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmDialog, setConfirmDialog] = useState({ isOpen: false, bookingId: null });

  useEffect(() => {
    // Load bookings from localStorage
    const storedBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    setBookings(storedBookings);
    setLoading(false);
  }, []);

  const handleDeleteBooking = (bookingId) => {
    setConfirmDialog({ isOpen: true, bookingId });
  };

  const confirmDelete = () => {
    if (confirmDialog.bookingId) {
      const updatedBookings = bookings.filter(b => b.id !== confirmDialog.bookingId);
      setBookings(updatedBookings);
      localStorage.setItem("bookings", JSON.stringify(updatedBookings));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <Card>
            <div className="text-center py-12">
              <p className="text-gray-500">Loading bookings...</p>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <>
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        onClose={() => setConfirmDialog({ isOpen: false, bookingId: null })}
        onConfirm={confirmDelete}
        title="Cancel Booking"
        message="Are you sure you want to cancel this booking? This action cannot be undone."
        confirmText="Yes, Cancel Booking"
        cancelText="No, Keep It"
        variant="danger"
      />
      
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">My Bookings</h1>
          <p className="text-gray-600 mb-8">View and manage your service bookings</p>

        {bookings.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <div className="mb-4">
                <FiClipboard className="mx-auto h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings yet</h3>
              <p className="text-gray-500 mb-4">You haven't made any service bookings yet.</p>
              <Button variant="primary" onClick={() => navigate("/services")}>
                Browse Services
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookings.map(booking => (
              <Card key={booking.id}>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">{booking.serviceName}</h3>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                    Booked
                  </span>
                </div>
                <div className="space-y-2 text-gray-600 mb-4">
                  <p><span className="font-medium">Patient:</span> {booking.patientName}</p>
                  <p><span className="font-medium">Visit Date:</span> {booking.visitDate}</p>
                  <p><span className="font-medium">Contact:</span> {booking.contactNumber}</p>
                  <p><span className="font-medium">Address:</span> {booking.address}</p>
                  <p className="text-sm text-gray-500">
                    <span className="font-medium">Booked on:</span> {booking.bookingDate}
                  </p>
                </div>
                <Button
                  variant="danger"
                  className="w-full flex items-center justify-center gap-2 cursor-pointer"
                  onClick={() => handleDeleteBooking(booking.id)}
                >
                  <FiTrash2 className="w-4 h-4" />
                  Cancel Booking
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
    </>
  );
}

