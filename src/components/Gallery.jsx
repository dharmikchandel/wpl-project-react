import { useGallery } from "../context/GalleryContext";

export function Gallery() {
    const gallery = useGallery();
    return(
        <div className="mb-[64px]">
            <div className="mb-[32px]">
                <div className="flex items-center justify-center mb-8">
                    <div className="h-px bg-[#8a9a5b] w-full" />
                    <h2 className="cormorant-garamond mx-4 bg-[#f5f2e9] px-2 text-4xl font-normal text-[#8a9a5b] whitespace-nowrap">
                        Our Gallery
                    </h2>
                    <div className="h-px bg-[#8a9a5b] w-full" />
                </div>
            </div>

            <div className="grid grid-cols-4 gap-6">
                {gallery.map(image => (
                    <div className="rounded-lg h-[250px] relative overflow-hidden">
                        <img 
                            key={image.id} 
                            src={image.imageURL} 
                            alt={image.altText}
                            className="object-cover h-full w-full transition-transform duration-500 hover:scale-110"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}