import { createContext, useContext } from "react";
export const ProductContext=createContext();
export const useProducts = ()=>{
    return useContext(ProductContext);
}