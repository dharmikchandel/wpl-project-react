export function ContactForm() {
    return(
        <div>
            <h1 className="cormorant-garamond text-4xl text-[#8a9a5b] font-medium mb-8">Contact Us</h1>
            <form>
                <div className="grid grid-cols-2">
                    <input 
                        type="text"
                        placeholder="Name"
                        className="w-lg mb-16 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8a9a5b] focus:border-transparent transition duration-200 text-gray-800 bg-white"
                        autoFocus
                    />

                    <input 
                        type="text"
                        placeholder="Phone Number"
                        className="w-lg mb-16 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8a9a5b] focus:border-transparent transition duration-200 text-gray-800 bg-white"
                    />

                    <input 
                        type="email"
                        placeholder="Email"
                        className="w-lg mb-16 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8a9a5b] focus:border-transparent transition duration-200 text-gray-800 bg-white"
                    />

                    <input 
                        type=""
                        placeholder=""
                        className="w-lg mb-16 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8a9a5b] focus:border-transparent transition duration-200 text-gray-800 bg-white"
                    />
                </div>

                <textarea
                    name="description"
                    placeholder="How can we help you?"
                    rows="4"
                    className="w-full mb-16 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#8a9a5b] focus:border-transparent transition duration-200 text-gray-800 bg-white resize-y"
                ></textarea>
            </form>

            <h1 className="cormorant-garamond text-4xl text-[#8a9a5b] mb-8">Want to make the <span className="font-semibold">PERFECT HOT CHOCOLATE?</span></h1>

            <iframe 
                // width="560" 
                // height="315" 
                src="https://www.youtube.com/embed/pn-W0DVQw8Y?si=WxTzBviKAdRciKwB" 
                title="YouTube video player" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
                className="rounded-md w-full h-[639px] shadow-md mb-6"
            ></iframe>
        </div>
    );
}