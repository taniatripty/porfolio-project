import React from 'react';
import Background from '../Background/Background';
import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';

const Mainlayout = () => {
    return (
        <div>
            <Background></Background>
            <Navbar></Navbar>
            <main className="relative z-10 min-h-screen p-4 md:p-8">
                <Outlet></Outlet>
            </main>
            <Footer>
                
            </Footer>
        </div>
    );
};

export default Mainlayout;