function Footer() {
    return(
        <footer className="cormorant-garamond bg-[#8a9a5b] text-[#f5f2e9] text-center p-6">
            <div className="">
                <h3 className="text-xl font-bold">SAGE & SEA</h3>
                <ul className="flex justify-center mx-4 gap-6">
                    <li className="my-4"><a href="#">Hours & Location</a></li>
                    <li className="my-4"><a href="#">Reservations</a></li>
                    <li className="my-4"><a href="#">Private Events</a></li>
                    <li className="my-4"><a href="#">Gift Cards</a></li>
                </ul>
                <p className="mt-4 text-base opacity-80">© 2025 Sage & Sea. All rights reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;