import { useEffect, useState } from "react";
import { getSales } from "../../service/api/salesApi";
import { getItemSales } from "../../service/api/itemSalesApi";
import "./SalesPage.css";

function SalesPage() {
  ///BUTTON DETAIL
  const [selectedSale, setSelectedSale] = useState(null);

  ///GET SALES
  const [sales, setSales] = useState([]);
  const [isLoadingSales, setIsLoadingSales] = useState(true);

  ///GET ITEM SALES
  const [itemSales, setItemSales] = useState([]);
  const [isLoadingItemSales, setIsLoadingItemSales] = useState(true);

  useEffect(()=> {
    setIsLoadingSales(true);
    getSales().then((res)=>{
      setSales(res.data['data']);
    }).catch(((err)=>{
      console.error(err);
    })).finally(()=>{
      setIsLoadingSales(false);
    })
  },[],);

   useEffect(()=> {
    if (!selectedSale) return;

    setIsLoadingItemSales(true);

    getItemSales(selectedSale["ID_NOTA"]).then((res)=>{
      setItemSales(res.data['data'] || []);
    }).catch(((err)=>{
      console.error(err);
      setItemSales([]);
    })).finally(()=>{
      setIsLoadingItemSales(false);
    })
  },[selectedSale],);

  return (
    <div id="id_sales" className="sales">
      <div className="sales-header">
        <h1 className="sales-title">Penjualan</h1>
        <button className="add-button">+ Add Penjualan</button>
      </div>

      <div className="sales-toolbar">
        <input
          type="text"
          placeholder="Search penjualan..."
          className="search-input"
        />
      </div>

      <div className="table-wrapper">
        <table className="sales-table">
          <thead>
            <tr>
              <th>ID Nota</th>
              <th>Tanggal</th>
              <th>Kode Pelanggan</th>
              <th>Subtotal</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {isLoadingSales ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  Loading...
                </td>
              </tr>
            ) : sales.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  Data belum ada
                </td>
              </tr>
            ) : sales.map((sale) => (
              <tr key={sale['ID_NOTA']}>
                <td>{sale['ID_NOTA']}</td>
                <td>{sale['TGL']}</td>
                <td>{sale['KODE_PELANGGAN']}</td>
                <td>{sale['SUBTOTAL']}</td>
                <td>
                  <button
                    className="detail-button"
                    onClick={() => setSelectedSale(sale)}
                  >
                    Detail
                  </button>

                  <button className="edit-button">Edit</button>
                  <button className="delete-button">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* DETAIL ITEM SALES */}
      {selectedSale && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedSale(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>Item Penjualan - {selectedSale['ID_NOTA']}</h2>

              <button
                className="close-button"
                onClick={() => setSelectedSale(null)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <table className="sales-table">
                <thead>
                  <tr>
                    <th>Nota</th>
                    <th>Kode Barang</th>
                    <th>Qty</th>
                    <th>Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {isLoadingItemSales ? (
                    <tr>
                      <td colSpan="3" style={{ textAlign: "center" }}>
                        Loading...
                      </td>
                    </tr>
                  ) : itemSales.length === 0 ? (
                    <tr>
                      <td colSpan="3" style={{ textAlign: "center" }}>
                        Data item belum ada
                      </td>
                    </tr>
                  ) : (
                    itemSales.map((item, index) => (
                      <tr key={index}>
                        <td>{item["NOTA"]}</td>
                        <td>{item["KODE_BARANG"]}</td>
                        <td>{item["QTY"]}</td>
                        <td>
                          <button className="edit-button">Edit</button>
                          <button className="delete-button">Delete</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SalesPage;