import React from 'react'

function Features() {
    return ( 
        <div className="container py-3 py-md-5 px-3">
            <div className="row py-3 py-md-5">
                <h3 className="mb-5">Invest with confidence</h3>
                <div className="col-lg-6 col-md-12 text-start">
                    <h5 className="mb-3">
                        Built around your financial journey
                    </h5>

                    <p className="text-secondary lh-lg">
                        Thousands of investors trust <strong>StockFlow</strong> to simplify
                        investing with powerful tools, transparent insights, and an intuitive
                        experience—all in one place.
                    </p>

                    <h5 className="mt-4 mb-3">
                        Simple, transparent investing
                    </h5>

                    <p className="text-secondary lh-lg">
                        No hidden surprises, unnecessary complexity, or distracting features. Clean design, clear pricing, and a platform that helps you focus on making better investment decisions.
                    </p>

                    <h5 className="mt-4 mb-3">
                        One platform. Every investment need.
                    </h5>

                    <p className="text-secondary lh-lg">
                        From discovering stocks to tracking portfolios, learning markets, analyzing fundamentals, exploring mutual funds, and automating strategies—StockFlow brings your complete investing ecosystem together.
                    </p>

                    <h5 className="mt-4 mb-3">
                        Smarter investing, every day
                    </h5>

                    <p className="text-secondary lh-lg">
                        Advanced analytics, personalized insights, risk awareness, and educational resources help you make informed decisions instead of emotional ones.
                    </p>
                </div>

                <div className="col-lg-6 col-md-12 text-start">
                    <div>
                        <img
                            src="media/images/homefeatures.jpg"
                            alt="Features Img"
                            className="img-fluid"
                        />
                    </div>
                    <div className="d-flex justify-content-center align-items-center gap-5 flex-wrap mt-4">
                        <a href="/products" className="text-decoration-none fw-semibold fs-6">
                            Explore Our Products
                            <i className="fa-solid fa-arrow-right-long ms-1"></i>
                        </a>

                        <a href="/trade" className="text-decoration-none fw-semibold fs-6">
                            Try Trade
                            <i className="fa-solid fa-arrow-right-long ms-1"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Features;