import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import './index.css';
import HomePg from './landing_page/home/HomePg';
import Signup from './landing_page/signup/Signup';
import AboutPg from './landing_page/about/AboutPg';
import ProductsPg from './landing_page/products/ProductsPg';
import PricingPg from './landing_page/pricing/PricingPg';
import SupportPg from './landing_page/support/SupportPg';
import Navbar from './landing_page/Navbar';
import Footer from './landing_page/Footer';
import PageNotFound from './landing_page/PageNotFound404';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<HomePg/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/about' element={<AboutPg/>}/>
      <Route path='/products' element={<ProductsPg/>}/>
      <Route path='/pricing' element={<PricingPg/>}/>
      <Route path='/support' element={<SupportPg/>}/>
      <Route path='*' element={<PageNotFound/>}/>
    </Routes>
    <Footer/>
  </BrowserRouter>
);