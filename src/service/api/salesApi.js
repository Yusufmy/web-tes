import api from "./axios";

export const getSales = () => {
    return api.get("/penjualan");
}

export const postSales = (data) => {
    return api.post("/penjualan", data);
}

export const patchSales = (id,data) => {
    return api.patch("/penjualan/"+id, data);
}

export const deleteSales = (id) => {
    return api.delete("/penjualan/"+id);
}
