function Hero() {
    return (
        <>
            <div className="flex items-center mb-12 gap-12">
                <div className="flex-1 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transform transition duration-500 hover:-translate-y-1">
                    <img src="assets\cafe-image.webp" className="w-full h-auto block "></img>
                </div>

                <div className="flex-1">
                    <h3 className="cormorant-garamond text-[24px] text-[#8a9a5b] mb-[16px]">Welcome to Sage & Sea</h3>
                    <p className="cormorant-garamond text-[16px] mb-[24px] leading-relaxed">At Sage & Sea, we believe that dining should be an experience that delights all the senses. Our restaurant is rooted in a commitment to seasonal, plant-forward cuisine, highlighting ingredients sourced from local farmers and growers who share our dedication to sustainability and quality.</p>
                    <p className="cormorant-garamond text-[16px] mb-[24px] leading-relaxed">Founded by Chef Dharmik in 2020, Sage & Sea has quickly earned a reputation for its thoughtfully crafted vegetarian menu that honors both tradition and innovation. Each dish celebrates the natural flavors of the land, telling a story of its origins—from organic produce grown on small family farms to the carefully selected herbs that elevate every plate.</p>
                    <p className="cormorant-garamond text-[16px] mb-[24px] leading-relaxed">Our passionate team is dedicated to creating a warm, welcoming atmosphere where guests can enjoy vibrant, nourishing meals in good company. We invite you to join us for a dining experience that is as memorable as it is mindful.</p>
                </div>
            </div>


                {/* <div className="grid grid-cols-3 gap-8">
                    <Appetizers />
                </div> */}
        </>
    );
}

export default Hero;