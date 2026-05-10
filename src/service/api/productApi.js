import api from "./axios";

export const getProduct = () => {
    return api.get("/barang")
}

export const postProduct = (data) => {
    return api.post("/barang", data)
}

export const patchProduct = (id, data) => {
    return api.patch("/barang"+id, data)
}