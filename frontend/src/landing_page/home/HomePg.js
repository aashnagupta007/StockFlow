import React from 'react';
import HeroSection from './HeroSection';
import Features from './Features';
import Pricing from './Pricing';
import Education from './Education';
import OpenAccount from '../OpenAccount';

function HomePg() {
    return ( 
        <>
            <HeroSection/>
            <Features/>
            <Pricing/>
            <Education/>
            <OpenAccount/>
        </>
     );
}

export default HomePg;