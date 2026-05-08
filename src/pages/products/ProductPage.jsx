import "./ProductPage.css";

function ProductPage() {
  const products = [
    {
      kode: "BRG_1",
      name: "Maulana Yusuf",
      category: "ATK",
      harga: "PRIA",
    },
    {
      kode: "BRG_2",
      name: "Rani",
      category: "ATK",
      harga: "WANITA",
    },
    {
      kode: "BRG_3",
      name: "Rizal",
      category: "ATK",
      harga: "PRIA",
    },
  ];

  return (
    <div id="id_product" className="products">
      <div className="products-header">
        <h1 className="products-title">products</h1>

        <button className="add-button">+ Add Customer</button>
      </div>

      <div className="products-toolbar">
        <input
          type="text"
          placeholder="Search products..."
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
              <th>Anak agkat</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {products.map((customer) => (
              <tr key={customer.kode}>
                <td>{customer.kode}</td>
                <td>{customer.name}</td>
                <td>{customer.city}</td>
                <td>{customer.gender}</td>
                <td>
                  <button className="edit-button">Edit</button>
                  <button className="delete-button">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductPage;