//used AI in this because was new to State Management of input fields

import { useState } from "react";

const initialFormState = {
    name: "", 
    price: 0, 
    desc: "", 
    image: null
}

export function NewItem({ onClose }) {
    const [item, setItem] = useState(initialFormState)

    const handleChange = (e) => {
        const { name, type, value, files } = e.target;

        setItem(prevItems => ({
            ...prevItems,
            [name]: type === 'file' 
                    ? files[0] 
                    : type === 'number'
                    ? parseFloat(value) || 0
                    : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setItem(initialFormState);
        onClose();
    }

    return(
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4 z-50 cormorant-garamond">
            <div className="bg-[#f5f2e9] p-8 rounded-xl shadow-2xl max-w-lg w-full transform transition-all duration-300 scale-100 opacity-100">
                <h2 className="text-3xl text-[#8a9a5b] font-bold mb-6 text-center">Add New Item</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <input 
                            type="file"
                            name="image"
                            placeholder="Item Image"
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8a9a5b] transition duration-200 text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#8a9a5b] file:text-[#f5f2e9] hover:file:bg-opacity-90"
                        />
                    </div>
                    <div>
                        <input 
                            type="text" 
                            name="name" 
                            placeholder="Item Name" 
                            value={item.name} 
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8a9a5b] focus:border-transparent transition duration-200 text-gray-800 bg-white"
                        />
                    </div>
                    <div>
                        <input 
                            type="number" 
                            name="price" 
                            placeholder="Item Price" 
                            value={item.price} 
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8a9a5b] focus:border-transparent transition duration-200 text-gray-800 bg-white"
                        />
                    </div>
                    <div>
                        <textarea
                            name="description"
                            placeholder="Item Description" 
                            value={item.description} 
                            onChange={handleChange} 
                            rows="4"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8a9a5b] focus:border-transparent transition duration-200 text-gray-800 bg-white resize-y"
                        ></textarea>
                    </div>
                    <div className="flex justify-end space-x-4 mt-6">
                        <button 
                            type="submit"
                            onClick={onClose}
                            className="cormorant-garamond bg-[#8a9a5b] px-6 py-2 rounded-lg text-[#f5f2e9] shadow-md hover:shadow-lg transform transition duration-300 hover:-translate-y-0.5"

                        >
                            Submit
                        </button>
                        <button 
                            type="button" 
                            onClick={onClose}
                            className="cormorant-garamond px-6 py-2 rounded-lg text-rose-700 border border-rose-700 hover:bg-rose-700 hover:text-[#f5f2e9] transition duration-300 transform hover:-translate-y-0.5"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}