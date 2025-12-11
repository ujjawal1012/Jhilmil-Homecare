import { useState } from "react";
import { FiEye, FiX } from "react-icons/fi";
import { mockPatients } from "../data/mockData";
import Card from "../components/Card";
import Button from "../components/Button";
import Modal from "../components/Modal";
import FilterBar from "../components/FilterBar";

export default function Patients() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [careTypeFilter, setCareTypeFilter] = useState("All");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const careTypes = ["All", ...new Set(mockPatients.map((p) => p.typeOfCare))];

  const filters = [
    {
      key: "status",
      label: "Status",
      value: statusFilter,
      options: [
        { value: "All", label: "All Status" },
        { value: "Active", label: "Active" },
        { value: "Inactive", label: "Inactive" },
      ],
    },
    {
      key: "careType",
      label: "Type of Care",
      value: careTypeFilter,
      options: careTypes.map((type) => ({ value: type, label: type })),
    },
  ];

  const handleFilterChange = (key, value) => {
    if (key === "status") {
      setStatusFilter(value);
    } else if (key === "careType") {
      setCareTypeFilter(value);
    }
  };

  const filteredPatients = mockPatients.filter((patient) => {
    const matchesSearch = patient.fullName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || patient.status === statusFilter;
    const matchesCareType =
      careTypeFilter === "All" || patient.typeOfCare === careTypeFilter;

    return matchesSearch && matchesStatus && matchesCareType;
  });

  const handlePatientClick = (patient) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPatient(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Patients</h1>
        <p className="text-gray-600 mb-8">
          Manage and view patient information
        </p>

        <FilterBar
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          filters={filters}
          onFilterChange={handleFilterChange}
          searchPlaceholder="Search patients by name..."
        />

        {filteredPatients.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No patients found matching your criteria.
              </p>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPatients.map((patient) => (
              <Card
                key={patient.id}
                className="hover:shadow-lg transition-shadow "
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-semibold text-gray-800">
                      {patient.fullName}
                    </h3>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        patient.status === "Active"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {patient.status}
                    </span>
                  </div>
                  <div className="space-y-2 text-gray-600">
                    <p>
                      <span className="font-medium">Age:</span> {patient.age}
                    </p>
                    <p>
                      <span className="font-medium">Care Type:</span>{" "}
                      {patient.typeOfCare}
                    </p>
                    <p>
                      <span className="font-medium">Next Visit:</span>{" "}
                      {patient.nextVisitDate}
                    </p>
                  </div>
                  <div className="mt-4">
                    <Button
                      onClick={() => handlePatientClick(patient)}
                      variant="primary"
                      className="w-full flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <FiEye className="w-4 h-4" />
                      View Details
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Patient Detail Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={closeModal}
          title={
            selectedPatient
              ? `${selectedPatient.fullName} - Details`
              : "Patient Details"
          }
        >
          {selectedPatient && (
            <div className="space-y-6">
              {/* Patient Info Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-gray-500 uppercase">Full Name</p>
                  <p className="text-base font-semibold text-gray-800">
                    {selectedPatient.fullName}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 uppercase">Age</p>
                  <p className="text-base font-semibold text-gray-800">
                    {selectedPatient.age}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 uppercase">
                    Type of Care
                  </p>
                  <p className="text-base font-semibold text-gray-800">
                    {selectedPatient.typeOfCare}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 uppercase">Status</p>
                  <span
                    className={`px-2 py-1 inline-block rounded-full text-xs font-medium ${
                      selectedPatient.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {selectedPatient.status}
                  </span>
                </div>

                <div>
                  <p className="text-xs text-gray-500 uppercase">Next Visit</p>
                  <p className="text-base font-semibold text-gray-800">
                    {selectedPatient.nextVisitDate}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 uppercase">
                    Assigned Caregiver
                  </p>
                  <p className="text-base font-semibold text-gray-800">
                    {selectedPatient.caregiverName}
                  </p>
                </div>
              </div>

              {/* Notes */}
              <div>
                <p className="text-xs text-gray-500 uppercase mb-1">Notes</p>
                <div className="bg-gray-50 p-4 rounded-lg text-gray-700 text-sm leading-relaxed">
                  {selectedPatient.notes}
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}
