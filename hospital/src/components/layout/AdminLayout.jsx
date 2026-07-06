import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const AdminLayout = ({ children }) => {
  return (
    <div className="flex bg-gray-100">

      <Sidebar />

      <div className="flex-1 flex flex-col min-h-screen">

        <Topbar />

        <main className="p-6 flex-1 overflow-y-auto">
          {children}
        </main>

      </div>

    </div>
  );
};

export default AdminLayout;