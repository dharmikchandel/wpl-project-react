import { createContext, useContext } from "react";
import { gallery } from "../data/galleryData";

const GalleryContext = createContext();

export function GalleryProvider({ children }) {
    return <GalleryContext.Provider value={gallery}>{children}</GalleryContext.Provider>;
}

export function useGallery() {
    const context = useContext(GalleryContext);
    console.log(context);
    if(!context) {
        throw new Error("useGallery must be used within a GalleryProvider");
    }
    return context;
}