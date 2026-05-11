import "./Sidebar.css";
import { NavLink, Routes, Route } from "react-router-dom";

import DashboardPage from "../../pages/dashboard/DashboardPage";
import CustomerPage from "../../pages/customers/CustomerPage";
import ProductPage from "../../pages/products/ProductPage";
import SalesPage from "../../pages/sales/SalesPage";

export default function Sidebar() {
  const menus = [
    { label: "Beranda", path: "/" },
    { label: "Pelanggan", path: "/customers" },
    { label: "Barang", path: "/barang" },
    { label: "Penjualan", path: "/sales" },
  ];

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h1 className="sidebar-title">Penjualan App</h1>

        <nav className="sidebar-nav">
          {menus.map((menu) => (
            <NavLink
              key={menu.label}
              to={menu.path}
              className={({ isActive }) =>
                isActive ? "sidebar-button active" : "sidebar-button"
              }
            >
              {menu.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/customers" element={<CustomerPage />} />
          <Route path="/barang" element={<ProductPage />} />
          <Route path="/sales" element={<SalesPage />} />
        </Routes>
      </main>
    </div>
  );
}