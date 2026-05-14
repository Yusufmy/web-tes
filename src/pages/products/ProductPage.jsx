import { useEffect, useState } from "react";
import { getProduct, postProduct, patchProduct, deleteProduct } from "../../service/api/productApi";
import { useToast } from "../../components/toast/ToastProvider";
import { formatCode } from "../../utils/currencyFormatter";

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

  ///EDIT PRODUTC
  const handleEdit = (product) => {
    setCustomer(product);

    setForm({
      NAMA: product['NAMA'],
      KATEGORI: product['KATEGORI'],
      HARGA: product['HARGA'],
    });

    setShowModal(true);
  }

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

  ///DELETE PRODUCT
  const handleDelete = async (id) =>{
    const confirmDelete = window.confirm("Yakin ingin menghapus produk ini?");

    console.log(id);
    if (!confirmDelete) return;

    try{
      await deleteProduct(id);
      showToast("Berhasil menghapus");

      feachProduct();
    }catch(err){
      console.log(err);
      showToast("Gagal menghapus data", "error");
    }
  }

  ///SEARCH
  const [search, setSearch] = useState("");

  
  const filteredProducts = products.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item['KODE']?.toLowerCase().includes(keyword) ||
      item['NAMA']?.toLowerCase().includes(keyword) ||
      item['KATEGORI']?.toLowerCase().includes(keyword) ||
      String(item['HARGA'])?.toLowerCase().includes(keyword)
    );
  });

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
          value={search}
          onChange={(e)=> setSearch(e.target.value)}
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
            </tr> : filteredProducts.length === 0 ? <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                              {search.trim() ? "Data tidak ditemukan" : "Data belum ada"}
              </td>
            </tr> : filteredProducts.map((item) => (
              <tr key={item['KODE']}>
                <td>{formatCode(item['KODE'])}</td>
                <td>{item['NAMA']}</td>
                <td>{item['KATEGORI']}</td>
                <td>{item['HARGA']}</td>
                <td>
                  <button className="edit-button" onClick={()=>handleEdit(item)}>Edit</button>
                  <button className="delete-button" onClick={()=>handleDelete(item['KODE'])}>Delete</button>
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
                    setCustomer(null);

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