import api from "./axios";

export const getItemSales = ($nota)=>{
    return api.get("/item-penjualan/"+$nota);
}