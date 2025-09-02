import Navbar from '../components/Navbar.jsx'
import Title from '../components/Title.jsx'
import Hero from '../components/Hero.jsx'
import { SignatureDishes } from "../components/SignatureDishes.jsx";
import { Gallery } from '../components/Gallery.jsx';
import { GalleryProvider } from '../context/GalleryContext.jsx';
import { Experiences } from '../components/Experiences.jsx';

function Home() {
    return(
        <>
            <Title />
            <Navbar />
            <div className="max-w-[1200px] mx-auto p-8">
                <Hero />
                <SignatureDishes />
                <GalleryProvider>
                    <Gallery />
                </GalleryProvider>
                <Experiences />
            </div>
        </>
    );
}

export default Home;