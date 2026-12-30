import React from 'react'

function signup() {
  return (
    <div className="container py-3 px-3 border-top">
            <div className="row text-center py-3 py-md-5">
                <h3 className="mt-3 mt-md-5 fw-bold">
                Try StockFlow
                </h3>

                <p className="text-muted fs-6">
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
  )
}

export default signup
