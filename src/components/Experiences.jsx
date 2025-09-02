export function Experiences() {
    return(
        <div className="mb-[64px]">
            <div className="mb-[32px]">
                <div className="flex items-center justify-center mb-8">
                    <div className="h-px bg-[#8a9a5b] w-full" />
                    <h2 className="cormorant-garamond mx-4 bg-[#f5f2e9] px-2 text-4xl font-normal text-[#8a9a5b] whitespace-nowrap">
                        Guest Experiences
                    </h2>
                    <div className="h-px bg-[#8a9a5b] w-full" />
                </div>
            </div>

            <div className="grid grid-cols-3 gap-8 cormorant-garamond italic">
                <div className="bg-white rounded-lg p-6 shadow-md">
                    <p className="mb-4 text-[#666666]">"The atmosphere at Sage & Sea is as delightful as their food. Every time I visit, I discover a new favorite dish with an interesting backstory!"</p>
                    <p className="text-[#8a9a5b]">- Devanshi Puthran</p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-md">
                    <p className="mb-4 text-[#666666]">"Their Eggplant Parmesan is simply divine. The chef personally came out to tell us about the inspiration behind the dish, which made the experience even more special."</p>
                    <p className="text-[#8a9a5b]">- Aadya Deshpande</p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-md">
                    <p className="mb-4 text-[#666666]">"Perfect spot for a special occasion! The Wild Mushroom Pappardelle is incredible, and their wine selection is carefully curated. Will definitely be back!"</p>
                    <p className="text-[#8a9a5b]">- Sahil Boricha</p>
                </div>
            </div>
        </div>
    );
}