import { useEffect, useState } from "react";
import { getProduct, postProduct, patchProduct } from "../../service/api/productApi";
import { useToast } from "../../components/toast/ToastProvider";

import "./ProductPage.css";

function ProductPage() {

  ///SHOW TOAS
  const { showToast } = useToast();

  ///SHOW MODAL
  const [showModal, setShowModal] = useState(false);
  
  //ADD PRODUCT
  const [form, setForm] = useState({
    "NAMA": "",
    "KATEGORI": "",
    "HARGA": "",
  });

   const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const [customer, setCustomer] = useState(null);
  const [isLoadingCustomer, setIsLoadingCustomer] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (customer) {
        await patchProduct(customer["KODE"], form);
        showToast("Data barang berhasil diubah");
      } else {
        await postProduct(form);
        showToast("Data barang berhasil ditambahkan");
      }

      setShowModal(false);
      setCustomer(null);

      setForm({
        NAMA: "",
        KATEGORI: "",
        HARGA: "",
      });

      feachProduct();
    } catch (err) {
      console.error(err);
      showToast("Gagal menyimpan data", "error");
    }
  };

  ///GET PRODUCT
  const [ products, setProducts ] = useState([]);
  const [ isLoading, setIsLoading ] = useState(true);

  const feachProduct = () => {
    setIsLoading(true);

    getProduct().then((res)=>{
      setProducts(res.data['data'] || []);
    })
    .catch((err)=>{
        console.error(err);
    })
    .finally(()=>{
    setIsLoading(false);

    })
  }

  useEffect(()=>{
    feachProduct();
  }, []);

  return (
    <div id="id_product" className="products">
      <div className="products-header">
        <h1 className="products-title">Barang</h1>

        <button className="add-button" onClick={() => setShowModal(true)}>+ Add Barang</button>
      </div>

      <div className="products-toolbar">
        <input
          type="text"
          placeholder="Search barang..."
          className="search-input"
        />
      </div>

      <div className="table-wrapper">
        <table className="products-table">
          <thead>
            <tr>
              <th>Kode</th>
              <th>Nama</th>
              <th>Kategori</th>
              <th>Harga</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {isLoading ? <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                Loading...
              </td>
            </tr> : products.length < 0 ? <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                Data belum ada
              </td>
            </tr> : products.map((item) => (
              <tr key={item['KODE']}>
                <td>{item['KODE']}</td>
                <td>{item['NAMA']}</td>
                <td>{item['KATEGORI']}</td>
                <td>{item['HARGA']}</td>
                <td>
                  <button className="edit-button">Edit</button>
                  <button className="delete-button">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{customer ? "Ubah Barang" : "Tambah Barang"}</h2>
                <button
                  className="close-button"
                  onClick={() => {
                    setShowModal(false);
                    setEditCustomer(null);

                    setForm({
                      "NAMA": "",
                      "KATEGORI": "",
                      "HARGA": "",
                    });
                  }}
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="customer-form">
                <input
                  type="text"
                  name="NAMA"
                  placeholder="Nama"
                  value={form.NAMA}
                  onChange={handleChange}
                  className="search-input"
                  required
                />

                <input
                  type="text"
                  name="KATEGORI"
                  placeholder="Kategori"
                  value={form.KATEGORI}
                  onChange={handleChange}
                  className="search-input"
                />

                <input
                  type="text"
                  name="HARGA"
                  placeholder="Harga"
                  value={form.HARGA}
                  onChange={handleChange}
                  className="search-input"
                />


               <div className="form-action">
                <button type="submit" className="add-button submit-button">
                  {customer ? "Ubah" : "Simpan"}
                </button>
              </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductPage;