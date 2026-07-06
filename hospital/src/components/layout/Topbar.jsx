import {
  Bell,
  Search,
  UserCircle,
} from "lucide-react";

const Topbar = () => {
  return (
    <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">

      <div className="relative">

        <Search
          className="absolute left-3 top-3 text-gray-400"
          size={18}
        />

        <input
          placeholder="Search..."
          className="border rounded-lg pl-10 pr-4 py-2 w-80"
        />

      </div>

      <div className="flex items-center gap-5">

        <Bell
          className="cursor-pointer"
          size={22}
        />

        <div className="flex items-center gap-2">

          <UserCircle size={36} />

          <div>

            <p className="font-semibold">
              Administrator
            </p>

            <small className="text-gray-500">
              System Admin
            </small>

          </div>

        </div>

      </div>

    </header>
  );
};

export default Topbar;