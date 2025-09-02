import { Link } from "react-router";

function Navbar() {
    return(
        <>
            <nav className="bg-[#a6c0ce] shadow-lg">
                <div className="flex justify-center-safe">
                    <ul className="grid grid-flow-col justify-items-center-safe space-x-12 m-3">
                        <Link to="/" className="cormorant-garamond group relative inline-block text-s  ">
                            Home
                            <span className="absolute left-0 -bottom-0.25 h-0.5 w-0 bg-[#8a9a5b] transition-all duration-300 group-hover:w-full"></span>    
                        </Link>
                        <Link to="/menu" className="cormorant-garamond group relative inline-block text-s  ">
                            Menu
                            <span className="absolute left-0 -bottom-0.25 h-0.5 w-0 bg-[#8a9a5b] transition-all duration-300 group-hover:w-full"></span>    
                        </Link>
                        <Link to="/contact" className="cormorant-garamond group relative inline-block text-s ">
                            Contact
                            <span className="absolute left-0 -bottom-0.25 h-0.5 w-0 bg-[#8a9a5b] transition-all duration-300 group-hover:w-full"></span>    
                        </Link>
                    </ul>
                </div>
            </nav>
        </>
    );
}

export default Navbar;