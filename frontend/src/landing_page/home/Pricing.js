import React from 'react'

function Pricing() {
    return ( 
        <div className="container py-3 py-md-5 px-3">
            <div className="row py-3 py-md-5">
                <div className="col-lg-5 col-md-12 text-start">
                    <h3 className="mb-5">Transparent Pricing</h3>
                    <h5 className="mb-3">
                        Pricing You Can Trust
                    </h5>

                    <p className="text-secondary lh-lg">
                        Clear, competitive pricing with no hidden surprises. Every fee is upfront, helping you invest with confidence and complete peace of mind.
                    </p>
                </div>

                <div className="col-lg-7 col-md-12 text-start">
                    <div>
                        <img
                            src="media/images/homepricing.jpg"
                            alt="Pricing Img"
                            className="img-fluid"
                        />
                    </div>
                    <div className="ms-lg-5">
                        <a href="/products" className="text-decoration-none fw-semibold fs-6">
                            Check Pricing
                            <i className="fa-solid fa-arrow-right-long ms-1"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Pricing;