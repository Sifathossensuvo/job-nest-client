import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../pages/shared/Navbar';
import Footer from '../pages/shared/Footer';
import ScrollToTop from '../../ScrollToTop';

const MainLayout = () => {
    return (
        <div>
            <ScrollToTop />
            <Navbar></Navbar>
         <Outlet></Outlet>
          <Footer></Footer>
        </div>
    );
};

export default MainLayout;