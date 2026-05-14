import { useEffect, useState } from "react";
import { getCustomers, postCustomer, deleteCustomer, patchCustomer } from "../../service/api/customerApi";
import { useToast } from "../../components/toast/ToastProvider";
import { formatText } from "../../utils/currencyFormatter";
import "./CustomerPage.css";

function CustomerPage() {

  ///SHOW TOAS
  const { showToast } = useToast();

  ///SHOW MODAL
  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    PELANGGAN_ID: "",
    NAMA: "",
    DOMISILI: "",
    JENIS_KELAMIN: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editCustomer) {
        await patchCustomer(editCustomer["ID_PELANGGAN"], form);

        showToast("Data pelanggan berhasil diubah");
      } else {
        await postCustomer(form);

        showToast("Data pelanggan berhasil ditambahkan");
      }

      setShowModal(false);
      setEditCustomer(null);

      setForm({
        PELANGGAN_ID: "",
        NAMA: "",
        DOMISILI: "",
        JENIS_KELAMIN: "",
      });

      fetchCustomers();
    } catch (err) {
      console.error(err);
      showToast("Gagal menyimpan data", "error");
    }
  };

  ///EDIT CUSTOMER
  const [editCustomer, setEditCustomer] = useState(null);
  const [isLoadingEditCustomer, setIsLoadingEditCustomer] = useState(true);

  const handleEdit = (customer) => {
    setEditCustomer(customer);

    setForm({
      PELANGGAN_ID: customer["ID_PELANGGAN"] || "",
      NAMA: customer["NAMA"] || "",
      DOMISILI: customer["DOMISILI"] || "",
      JENIS_KELAMIN: customer["JENIS_KELAMIN"] || "",
    });

    setShowModal(true);
  };
  ///END EDIT CUSTOMER


  ///DELETE CUSTOMER
   const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Yakin ingin menghapus pelanggan ini?");

    if (!confirmDelete) return;

    try {
      await deleteCustomer(id);

      fetchCustomers();

      showToast("Data pelanggan berhasil dihapus");
    } catch (err) {
      console.error(err);
      showToast("Gagal menghapus data", "error");
    }
  };
  ///END DELETE CUSTOMER


  ///GET CUSTOMERS
   const [customers, setCustomers] = useState([]);
   const [isLoading, setIsLoading] = useState(true);

   const fetchCustomers = () => {
    setIsLoading(true);

    getCustomers()
      .then((res) => {
        setCustomers(res.data["data"] || []);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setIsLoading(false);
      });
    };

  useEffect(() => {
    fetchCustomers();
  }, []);
  ///END GET CUSTOMERS

  ///SEARCH
  const [search, setSearch] = useState("");

  const filteredCustomers = customers.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item["ID_PELANGGAN"]?.toLowerCase().includes(keyword) ||
      item["NAMA"]?.toLowerCase().includes(keyword) ||
      item["DOMISILI"]?.toLowerCase().includes(keyword) ||
      item["JENIS_KELAMIN"]?.toLowerCase().includes(keyword)
    );
  });

  return (
    <div id="id_customer" className="customer">
      <div className="customer-header">
        <h1 className="customer-title">Pelanggan</h1>

        <button className="add-button" onClick={() => setShowModal(true)}>+ Add Pelanggan</button>
      </div>

      <div className="customer-toolbar">
        <input
          type="text"
          placeholder="Search pelanggan..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-wrapper">
        <table className="customer-table">
          <thead>
            <tr>
              <th>ID Pelanggan</th>
              <th>Nama</th>
              <th>Domisili</th>
              <th>Gender</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
          {isLoading ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                Loading...
              </td>
            </tr>
          ) :filteredCustomers.length === 0 ? 
          <tr>
            <td colSpan="5" style={{ textAlign: "center" }}>
              {search.trim() ? "Data tidak ditemukan" : "Data belum ada"}
            </td>
          </tr> :filteredCustomers.map((item) => (
            <tr key={item['ID_PELANGGAN']}>
              <td>{formatText (item['ID_PELANGGAN'])}</td>
              <td>{item['NAMA']}</td>
              <td>{item['DOMISILI']}</td>
              <td>{item['JENIS_KELAMIN']}</td>
              <td>
                <button className="edit-button" onClick={() => handleEdit(item)}>Edit</button>
                <button className="delete-button" onClick={() => handleDelete(item["ID_PELANGGAN"])}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
        </table>
        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>{editCustomer ? "Ubah Pelanggan" : "Tambah Pelanggan"}</h2>
                <button
                  className="close-button"
                  onClick={() => {
                    setShowModal(false);
                    setEditCustomer(null);

                    setForm({
                      PELANGGAN_ID: "",
                      NAMA: "",
                      DOMISILI: "",
                      JENIS_KELAMIN: "",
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
                  name="DOMISILI"
                  placeholder="Domisili"
                  value={form.DOMISILI}
                  onChange={handleChange}
                  className="search-input"
                />

                <label className="radio-label">
                  <input
                    type="radio"
                    name="JENIS_KELAMIN"
                    value="PRIA"
                    checked={form.JENIS_KELAMIN === "PRIA"}
                    onChange={handleChange}
                  />
                  Pria
                </label>

                <label className="radio-label">
                  <input
                    type="radio"
                    name="JENIS_KELAMIN"
                    value="WANITA"
                    checked={form.JENIS_KELAMIN === "WANITA"}
                    onChange={handleChange}
                  />
                  Wanita
                </label>

               <div className="form-action">
                <button type="submit" className="add-button submit-button">
                  {editCustomer ? "Ubah" : "Simpan"}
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

export default CustomerPage;