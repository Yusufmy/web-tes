import "./CustomerPage.css";

function CustomerPage() {
  const customers = [
    {
      id: "PELANGGAN_1",
      name: "Maulana Yusuf",
      city: "Bogor",
      gender: "PRIA",
    },
    {
      id: "PELANGGAN_2",
      name: "Rani",
      city: "Jakarta",
      gender: "WANITA",
    },
    {
      id: "PELANGGAN_3",
      name: "Rizal",
      city: "Bandung",
      gender: "PRIA",
    },
  ];

  return (
    <div id="id_customer" className="customer">
      <div className="customer-header">
        <h1 className="customer-title">Customers</h1>

        <button className="add-button">+ Add Customer</button>
      </div>

      <div className="customer-toolbar">
        <input
          type="text"
          placeholder="Search customer..."
          className="search-input"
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
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>{customer.id}</td>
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

export default CustomerPage;