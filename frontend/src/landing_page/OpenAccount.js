import React from 'react'

function OpenAccount() {
    return ( 
        <div className="container py-3 py-md-5 px-3">
            <div className="row text-center py-3 py-md-5">
                <h3 className="mt-3 mb-2 fw-bold">
                    Invest smarter with StockFlow
                </h3>

                <p className="text-muted fs-6">
                    A fast, intuitive trading platform with transparent pricing, ₹0 delivery brokerage, and flat ₹20 intraday & F&O trades.
                </p>

                <button
                    className="btn btn-primary m-3 px-4 px-md-5 py-2 mt-2 mx-auto"
                    style={{ maxWidth: "250px" }}
                    onClick={() => window.location.href = "http://localhost:3000/signup"}
                >
                    Sign Up for Free
                </button>
            </div>
        </div>
     );
}

export default OpenAccount;