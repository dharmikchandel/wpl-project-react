import { useState } from 'react';
import Navbar from '../components/Navbar.jsx'
import Title from '../components/Title.jsx'
import { Appetizers } from '../components/Appetizers.jsx';
import { Mains } from '../components/Mains.jsx';
import { Desserts } from '../components/Desserts.jsx';
import { NewItem } from '../components/NewItem.jsx';

function Menu() {
    const [isOpen, setIsOpen] = useState(false);

    return(
        <>
            <Title />
            <Navbar />
            <div className="max-w-[1200px] mx-auto p-8">
                <Appetizers />
                <Mains />
                <Desserts />
                <button 
                    className="cormorant-garamond bg-[#8a9a5b] px-4 py-2 rounded-lg text-[#f5f2e9] cursor-pointer shadow-md hover:shadow-xl transform transition duration-400 hover:-translate-y-1"
                    onClick={() => setIsOpen(true)}
                >
                    Add Item
                </button>
                {isOpen && <NewItem onClose={() => setIsOpen(false)}/>}
            </div>
        </>
    );
}

export default Menu;