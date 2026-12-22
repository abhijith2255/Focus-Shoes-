import { createContext, useContext } from "react";

/* cart count and search text, shared by the navbar and the pages */
export const Shop = createContext(null);
export const useShop = () => useContext(Shop);
