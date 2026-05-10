import api from "./axios";

export const getCustomers = () => {
  return api.get("/pelanggan");
};

export const postCustomer = (data) => {
    return api.post("/pelanggan", data)
}

export const deleteCustomer = (id) => {
    return api.delete("/pelanggan/"+id)
}

export const patchCustomer = (id, data) => {
    return api.patch("/pelanggan/"+id, data)
}