import React from 'react'
import HeroSection from './HeroSection'
import LeftImage from './LeftImage'
import RightImage from './RightImage'
import Signup from './Signup'

function ProductsPg() {
  return (
    <div>
      <HeroSection/>
      <LeftImage
        imgUrl="/media/images/trade.jpg"
        productName="Trade"
        description="Our fast and intuitive trading platform provides real-time market data, interactive charts, advanced stock analysis, and a seamless user interface. Stay updated with live market movements and make informed investment decisions from any device."
        tryDemo="/flowconnect"
        learnMore="/trade"
        />

        <RightImage
        imgUrl="/media/images/ledger.jpg"
        productName="Ledger"
        description="Your personalized investment dashboard that brings together portfolio performance, transaction history, holdings, profit & loss reports, and detailed analytics. Gain valuable insights into your investments through intuitive visualizations."
        learnMore="/ledger"
        />

        <LeftImage
        imgUrl="/media/images/fundly.jpg"
        productName="Fundly"
        description="Discover mutual funds, ETFs, and long-term investment opportunities with curated insights, performance metrics, and risk analysis. Build a diversified portfolio aligned with your financial goals."
        learnMore="/fundly"
        />

        <RightImage
        imgUrl="/media/images/academy.jpg"
        productName="Academy"
        description="Academy is StockFlow's dedicated learning platform designed to help investors build a strong foundation in financial markets. Explore beginner-friendly lessons, in-depth guides, practical investing strategies, and market concepts through easy-to-understand content. Whether you're taking your first steps into investing or looking to refine your skills, Academy provides the knowledge and confidence to make informed financial decisions."
        learnMore="/academy"
        maxWidth="70%"
        />

        <Signup/>
    </div>
  )
}

export default ProductsPg
