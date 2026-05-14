import { useEffect, useState } from "react";
import { getSales, postSales, patchSales, deleteSales } from "../../service/api/salesApi";
import { getItemSales } from "../../service/api/itemSalesApi";
import { getCustomers } from "../../service/api/customerApi"
import { getProduct } from "../../service/api/productApi"
import { useToast } from "../../components/toast/ToastProvider";
import { formatText, formatCode } from "../../utils/currencyFormatter";

import "./SalesPage.css";

function SalesPage() {
  ///BUTTON DETAIL
  const [selectedSale, setSelectedSale] = useState(null);

  ///SHOW MODAL
  const [showModal, setShowModal] = useState(false);

  ///SHOW TOAS
  const { showToast } = useToast();

  ///GET SALES
  const [sales, setSales] = useState([]);
  const [isLoadingSales, setIsLoadingSales] = useState(true);

  const fetchSales = () => {
    setIsLoadingSales(true);
    
    getSales().then((res)=>{
      setSales(res.data['data']);
    }).catch(((err)=>{
      console.error(err);
    })).finally(()=>{
      setIsLoadingSales(false);
    });
    
  }
  
  useEffect(()=> {
    fetchSales();
  },[],);

  ///GET ITEM SALES
  const [itemSales, setItemSales] = useState([]);
  const [isLoadingItemSales, setIsLoadingItemSales] = useState(true);

  const fetchItemSales = () => {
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

  }

  useEffect(()=> {
   fetchItemSales();
  },[selectedSale],);

   ///GET CUSTOMERS
     const [customers, setCustomers] = useState([]);
     const [isCustomerLoading, setIsCustomerLoading] = useState(true);
  
     const fetchCustomers = () => {
      setIsCustomerLoading(true);
  
      getCustomers()
        .then((res) => {
          setCustomers(res.data["data"] || []);
        })
        .catch((err) => {
          console.error(err);
        })
        .finally(() => {
          setIsCustomerLoading(false);
        });
      };
  
    useEffect(() => {
      fetchCustomers();
    }, []);
    ///END GET CUSTOMERS

   ///GET PRODUCT
    const [ products, setProducts ] = useState([]);
    const [ isProductLoading, setIsProductLoading ] = useState(true);
  
    const feachProduct = () => {
      setIsProductLoading(true);
  
      getProduct().then((res)=>{
        setProducts(res.data['data'] || []);
      })
      .catch((err)=>{
          console.error(err);
      })
      .finally(()=>{
      setIsProductLoading(false);
  
      })
    }
  
    useEffect(()=>{
      feachProduct();
    }, []);

  ///ADD END EDIT SALES

  const [addEditSales, setAddEditSales] = useState(null);
  const [isLoadingAddEditSales, setIsLoadingAddEditSales] = useState(true);

  const initialForm = {
    TGL: "",
    KODE_PELANGGAN: "",
    items: [
      {
        KODE_BARANG: "",
        QTY: "",
      },
    ],
  };

  const resetForm = () => {
    setForm(initialForm);
    setAddEditSales(null);
  };

  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...form.items];
    updatedItems[index][field] = value;

    setForm({
      ...form,
      items: updatedItems,
    });
  };

  const addItem = () => {
    setForm({
      ...form,
      items: [
        ...form.items,
        {
          KODE_BARANG: "",
          QTY: "",
        },
      ],
    });
  };

  const removeItem = (index) => {
    const updatedItems = form.items.filter((_, i) => i !== index);

    setForm({
      ...form,
      items: updatedItems,
    });
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (addEditSales) {
        await patchSales(addEditSales.ID_NOTA, form);
        showToast("Berhasil edit");

      } else {
        await postSales(form);

        showToast("Berhasil menambah");
      }

      setShowModal(false);
      fetchSales();
    } catch (err) {
      console.error(err);
        showToast("Gagal mengirim data");
    }
  };

  const handleEdit = async (sale) => {
    try {
      const res = await getItemSales(sale["ID_NOTA"]);
      const items = res.data["data"] || [];

      setAddEditSales(sale);

      setForm({
        TGL: sale["TGL"] || "",
        KODE_PELANGGAN: sale["KODE_PELANGGAN"] || "",
        items: items.map((item) => ({
          KODE_BARANG: item["KODE_BARANG"] || "",
          QTY: item["QTY"] || "",
        })),
      });

      setShowModal(true);
    } catch (err) {
      console.error(err);
      showToast("Gagal mengambil data edit", "error");
    }
  };

  const handleDelete = async (id) =>{
    const confirmDelete = window.confirm("Yakin ingin menghapus penjualan ini?");

    console.log(id);
    if (!confirmDelete) return;

    try{
      await deleteSales(id);
      showToast("Berhasil menghapus");
    
      setShowModal(false);
      fetchSales();
    }catch(err){
      console.log(err);
      showToast("Gagal menghapus data", "error");
    }

  }

  ///SEARCH
  const [search, setSearch] = useState("");

  const filteredSales = sales.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      String(item["ID_NOTA"] ?? "").toLowerCase().includes(keyword) ||
      String(item["TGL"] ?? "").toLowerCase().includes(keyword) ||
      String(item["KODE_PELANGGAN"] ?? "").toLowerCase().includes(keyword) ||
      String(item["SUBTOTAL"] ?? "").toLowerCase().includes(keyword)
    );
  });

  return (
    <div id="id_sales" className="sales">
      <div className="sales-header">
        <h1 className="sales-title">Penjualan</h1>
        <button className="add-button" onClick={() => {
          resetForm();
          setShowModal(true);
        }}>+ Add Penjualan</button>
      </div>

      <div className="sales-toolbar">
        <input
          type="text"
          placeholder="Search penjualan..."
          className="search-input"
          value={search}
          onChange={(e)=> setSearch(e.target.value)}
        />
      </div>

      <div className="table-wrapper">
        <table className="sales-table">
          <thead>
            <tr>
              <th>ID Nota</th>
              <th>Tanggal</th>
              <th>Kode Pelanggan</th>
              <th>Nama Pelanggan</th>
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
            ) : filteredSales.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  {search.trim() ? "Data tidak ditemukan" : "Data belum ada"}
                </td>
              </tr>
            ) : filteredSales.map((sale) => (
              <tr key={sale['ID_NOTA']}>
                <td>{formatText(sale['ID_NOTA'])}</td>
                <td>{sale['TGL']}</td>
                <td>{formatText(sale['KODE_PELANGGAN'])}</td>
                <td>{sale['pelanggan']['NAMA']}</td>
                <td>{sale['SUBTOTAL']}</td>
                <td>
                  <button
                    className="detail-button"
                    onClick={() => setSelectedSale(sale)}
                  >
                    Detail
                  </button>

                  <button className="edit-button" onClick={(e)=>handleEdit(sale)}>Edit</button>
                  <button className="delete-button" onClick={(e)=>handleDelete(sale['ID_NOTA'])}>Delete</button>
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
              <h2>Item Penjualan - {formatText(selectedSale['ID_NOTA'])}</h2>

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
                    <th>Nama Barang</th>
                    <th>Harga</th>
                    <th>Qty</th>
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
                        <td>{formatText(item["NOTA"])}</td>
                        <td>{formatCode(item["KODE_BARANG"])}</td>
                        <td>{item["barang"]["NAMA"]}</td>
                        <td>{item["barang"]?.['HARGA']}</td>
                        <td>{item["QTY"]}</td>
                        {/* <td>
                          <button className="edit-button">Edit</button>
                          <button className="delete-button">Delete</button>
                        </td> */}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ADD SALES */}
      {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{"Tambah Barang"}</h2>
                <button
                  className="close-button"
                  onClick={() => {
                    setShowModal(false);
                    closeModal();
                  }}
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="customer-form">
                {/* TANGGAL */}
                <input
                  type="date"
                  name="TGL"
                  value={form.TGL}
                  onChange={handleChange}
                  className="search-input"
                  required
                />

                {/* DROPDOWN PELANGGAN */}
                <select
                  name="KODE_PELANGGAN"
                  value={form.KODE_PELANGGAN}
                  onChange={handleChange}
                  className="search-input"
                  required
                >
                  <option value="">Pilih Pelanggan</option>

                  {customers.map((customer) => (
                    <option
                      key={customer.ID_PELANGGAN}
                      value={customer.ID_PELANGGAN}
                    >
                      {customer.ID_PELANGGAN} - {customer.NAMA}
                    </option>
                  ))}
                </select>

                {/* ITEMS */}
                {form.items.map((item, index) => (
                  <div key={index} className="item-row">
                    <select
                      value={item.KODE_BARANG}
                      onChange={(e) =>
                        handleItemChange(index, "KODE_BARANG", e.target.value)
                      }
                      className="search-input"
                      required
                    >
                      <option value="">Pilih Barang</option>

                      {products.map((product) => (
                        <option
                          key={product.KODE}
                          value={product.KODE}
                        >
                          {product.KODE} - {product.NAMA}
                        </option>
                      ))}
                    </select>

                   <input
                      type="number"
                      placeholder="Qty"
                      min="1"
                      value={item.QTY}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value === "" || Number(value) >= 1) {
                          handleItemChange(index, "QTY", value);
                        }
                      }}
                      className="search-input"
                      required
                    />

                    {form.items.length > 1 && (
                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => removeItem(index)}
                      >
                        Hapus
                      </button>
                    )}
                  </div>
                ))}

                <button
                  type="button"
                  className="add-button"
                  onClick={addItem}
                >
                  + Tambah Barang
                </button>

                <div className="form-action">
                  <button type="submit" className="add-button submit-button">
                    Simpan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
    </div>
  );
}

export default SalesPage;