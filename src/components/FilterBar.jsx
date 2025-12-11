import { FiSearch } from "react-icons/fi";
import CustomDropdown from "./CustomDropdown";

export default function FilterBar({ 
  searchValue, 
  onSearchChange, 
  filters, 
  onFilterChange,
  searchPlaceholder = "Search..."
}) {
  return (
    <div className="mb-6 space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
        />
      </div>

      {/* Filters */}
      {filters && filters.length > 0 && (
        <div className="flex flex-wrap gap-4">
          {filters.map((filter) => (
            <CustomDropdown
              key={filter.key}
              label={filter.label}
              options={filter.options}
              value={filter.value}
              onChange={(value) => onFilterChange(filter.key, value)}
              placeholder={`Select ${filter.label}`}
              className="min-w-[160px]"
            />
          ))}
        </div>
      )}
    </div>
  );
}

