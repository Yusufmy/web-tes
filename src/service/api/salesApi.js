import api from "./axios";

export const getSales = () => {
    return api.get("/penjualan");
}
