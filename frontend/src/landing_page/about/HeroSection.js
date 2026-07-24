import React from 'react'

function HeroSection() {
  return (
    <div className="container py-3 py-md-5 px-3">
        <div className="row text-center py-3 py-md-5">
            <div className="col-lg-10 mx-auto">
            <h3 className="fs-3 fw-semibold mb-4">
                We are building the future of investing by making financial markets
                simple, transparent, and accessible for everyone.
            </h3>
            </div>
        </div>
        <div className="row py-5 border-top">
            <div className="col-md-6 mb-4 px-lg-5">
            <p className="text-muted lh-lg">
                StockFlow was created with the vision of empowering investors through
                technology-first solutions that simplify market research, portfolio
                tracking, and investment decision-making. 
                Our goal is to eliminate the
                complexity that often discourages individuals from participating in the
                stock market.
            </p>

            <p className="text-muted lh-lg">
                Our platform combines real-time market data, intuitive analytics, and
                smart portfolio insights to help users make informed investment
                decisions with confidence.
            </p>
            </div>

            <div className="col-md-6 px-lg-5">
            <p className="text-muted lh-lg">
                Whether you're a beginner or an experienced investor, StockFlow offers
                a seamless experience through powerful tools such as watchlists,
                portfolio tracking, stock screening, and performance analytics.
            </p>

            <p className="text-muted lh-lg">
                We are committed to continuous innovation and financial education,
                building products that make investing easier, smarter, and more
                accessible for everyone.
            </p>
            </div>
        </div>
    </div>
  )
}

export default HeroSection
