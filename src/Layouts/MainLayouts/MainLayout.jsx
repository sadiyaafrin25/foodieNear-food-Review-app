import React from 'react';
import Navbar from '../../Components/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../../Components/Footer/Footer';

const MainLayout = () => {
    return (
        <div>
            <nav> <Navbar></Navbar> </nav>

            <div>
                <Outlet></Outlet>
            </div>
            
            <footer> <Footer></Footer> </footer>
        </div>
    );
};

export default MainLayout;