import React from 'react'

function HeroSection() {
    return ( 
        <div className="container py-3 py-md-5 px-3">
            <div className="row text-center py-3 py-md-5">
                <img
                src="media/images/homehero.jpg"
                alt="Hero"
                className="img-fluid mx-auto mb-4"
                style={{ maxWidth: "750px" }}
                />

                <h2 className="mt-3 mt-md-5 fw-bold">
                Turn possibilities into results
                </h2>

                <p className="text-muted fs-5">
                Invest in stocks, mutual funds, ETFs, bonds, and beyond, all in one place.
                </p>

                <button
                className="btn btn-primary m-3 px-4 px-md-5 py-2 mt-2 mx-auto"
                style={{ maxWidth: "250px" }}
                onClick={() => window.location.href = "http://localhost:3000/signup"}
                >
                Sign Up
                </button>
            </div>
        </div>
     );
}

export default HeroSection;