function Card({ menuItem }) {
    return(
        <div className="group bg-white cormorant-garamond overflow-hidden rounded-lg shadow-md hover:shadow-xl transform transition duration-300 hover:-translate-y-1 relative">

            <img 
                src={menuItem.imageURL} 
                className="object-cover h-[200px] w-full transition-transform duration-400 group-hover:scale-105" 
                alt={menuItem.name} 
            />

            <div className="p-6 relative">

                <div className="flex justify-between mb-4">
                    <span className="text-[#8a9a5b] text-2xl font-semibold">
                        {menuItem.name}
                    </span>
                    <span className="text-[#333333] text-2xl font-semibold">
                        ${menuItem.price}
                    </span>
                </div>

                <p className="text-base mb-4">{menuItem.description}</p>

                <div className="flex gap-2 text-xs font-medium">
                    {menuItem.tags.map((tag, index) => (
                        <span key={index} className="bg-[#a6c0ce] text-[#333333] px-2 py-1 rounded">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

        </div>
    );
}

export default Card;