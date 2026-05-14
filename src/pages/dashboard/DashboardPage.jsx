import { useEffect, useState } from "react";
import { getCustomers } from "../../service/api/customerApi"
import { getProduct } from "../../service/api/productApi"
import { getSales } from "../../service/api/salesApi"

import "./DashboardPage.css";

function DashboardPage() {

  const [customers, setCustomers] = useState([]);
  const [isLoadingCutomers, setIsLoadingCustomers] = useState(true);
  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [sales, setSales] = useState([]);
  const [isLoadingSales, setIsLoadingSales] = useState(true);

  useEffect(()=> {
    setIsLoadingCustomers(true);
    getCustomers().then((res)=>{
      setCustomers(res.data["data"]); 
    }).catch((err)=>{
      console.error(err)
    }).finally(()=>{
      setIsLoadingCustomers(false);
    })
  },[]);

  useEffect(()=> {
    setIsLoadingProducts(true);
    getProduct().then((res)=>{
      setProducts(res.data["data"]);
    }).catch((err)=>{
      console.error(err)
    }).finally(()=>{
      setIsLoadingProducts(false);
    })
  },[]);

  useEffect(()=> {
    setIsLoadingSales(true);
    getSales().then((res)=>{
      setSales(res.data["data"]);
    }).catch((err)=>{
      console.error(err)
    }).finally(()=>{
      setIsLoadingSales(false);
    })
  },[]);

  const summary = [
    { title: "Pelanggan", total: isLoadingCutomers ? "Loading..." : customers.length },
    { title: "Barang", total: isLoadingProducts ? "Loading..." : products.length },
    { title: "Penjualan", total: isLoadingSales ? "Loading..." : sales.length },
  ];

  return (
    <div id="id_dashboard" className="dashboard">
      <h1 className="dashboard-title">Dashboard</h1>

      <div className="dashboard-cards">
        {summary.map((item) => (
          <div className="dashboard-card" key={item.title}>
            <h3 className="card-title">{item.title}</h3>
            <p className="card-total">{item.total}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardPage;