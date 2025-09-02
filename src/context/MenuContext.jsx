import { createContext, useContext } from "react";
import { menuData, appetizers, mains, desserts, signatures } from "../data/menuData";

const MenuContext = createContext();

export function MenuProvider({ children }) {

    return <MenuContext.Provider value={{ appetizers, mains, desserts, signatures }}>{children}</MenuContext.Provider>
}

export function getById(id) {
    return menuData.filter(item => item.id === id)
}

export function useMenu() {
    const context = useContext(MenuContext);
    if(!context) {
        throw new Error("useMenu must be used within a MenuProvider")
    }
    return context;
}