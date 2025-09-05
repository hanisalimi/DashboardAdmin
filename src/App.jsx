import { useState } from "react";
import { useRoutes } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import routes from "./routes";
export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  let router = useRoutes(routes);
  return (
    <div className="flex">
      {/* sidebar */}
      {sidebarOpen && (
        <div className="w-1/5 bg-base-200 min-h-screen">
          <Sidebar />
        </div>
      )}
      {/* Main content */}
      <div className="flex-1">
        <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        {router}
      </div>
    </div>
  );
}
