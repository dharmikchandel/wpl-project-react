import Navbar from '../components/Navbar.jsx'
import Title from '../components/Title.jsx'
import { Appetizers } from '../components/Appetizers.jsx';
import { Mains } from '../components/Mains.jsx';
import { Desserts } from '../components/Desserts.jsx';

function Menu() {
    return(
        <>
            <Title />
            <Navbar />
            <div className="max-w-[1200px] mx-auto p-8">
                <Appetizers />
                <Mains />
                <Desserts />
            </div>
        </>
    );
}

export default Menu;