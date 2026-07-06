import { Search } from "lucide-react";

const SearchBar = ({
  value,
  onChange,
  placeholder = "Search...",
}) => {
  return (
    <div className="relative">

      <Search
        className="
          absolute
          left-3
          top-3
          text-gray-400
        "
        size={18}
      />

      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          w-full
          border
          rounded-lg
          pl-10
          pr-4
          py-2
          focus:ring-2
          focus:ring-blue-500
          outline-none
        "
      />

    </div>
  );
};

export default SearchBar;