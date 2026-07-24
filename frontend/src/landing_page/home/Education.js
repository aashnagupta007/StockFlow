import React from 'react'

function Education() {
    return ( 
        <div className="container py-3 py-md-5 px-3 mt-5">
            <div className="row py-3 py-md-5">
                <div className="col-lg-6 col-md-12 text-start">
                    <img
                        src="media/images/homeeducation.jpg"
                        alt="Education Img"
                        className="img-fluid"
                    />
                </div>
                <div className="col-lg-6 col-md-12 text-start">
                    <h3 className="mb-5">Education and Community</h3>
                    <h5 className="mt-5">Free investing education</h5>
                    <p className="text-secondary lh-lg">
                        FlowLearn, our comprehensive learning platform, helps you master the stock market—from investing basics and fundamental analysis to advanced trading strategies and portfolio management.
                    </p>
                    <div>
                        <a href="/academy" className="text-decoration-none fw-semibold fs-6">
                            Academy
                            <i className="fa-solid fa-arrow-right-long ms-1"></i>
                        </a>
                    </div>

                    <h5 className="mt-5">Join the investing community</h5>
                    <p className="text-secondary lh-lg">
                        FlowConnect is a vibrant community where investors and traders discuss markets, share ideas, ask questions, and learn from one another in real time.
                    </p>
                    <div>
                        <a href="/flowconnect" className="text-decoration-none fw-semibold fs-6">
                            FlowConnect
                            <i className="fa-solid fa-arrow-right-long ms-1"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Education;