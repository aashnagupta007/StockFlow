import React from 'react'

function Brokerage() {
  return (
    <div className="container px-3 mb-5 border-bottom">
        <div className="row text-center py-3">
            {/* Free Equity Delivery */}
            <div className="col-12 col-lg-4 px-5">
            <img
                src="/media/images/zero.svg"
                alt="Free Equity Delivery"
                className="img-fluid mb-4"
                style={{ maxHeight: "180px" }}
            />

            <h3 className="fw-semibold mb-3">Free Equity Delivery</h3>

            <p className="text-muted lh-lg">
                Build your long-term investment portfolio without paying brokerage on
                equity delivery trades. Invest confidently across major Indian
                exchanges with simple, transparent pricing and zero hidden costs.
            </p>
            </div>

            {/* Intraday & Derivatives */}
            <div className="col-12 col-lg-4 px-5">
            <img
                src="/media/images/twenty.svg"
                alt="Intraday & Derivatives"
                className="img-fluid mb-4"
                style={{ maxHeight: "180px" }}
            />

            <h3 className="fw-semibold mb-3">Intraday & Derivatives</h3>

            <p className="text-muted lh-lg">
                Trade equities, futures, options, currencies, and commodities with
                competitive brokerage plans. Our straightforward pricing helps you
                focus on trading without worrying about unexpected fees.
            </p>
            </div>

            {/* Commission-Free Mutual Funds */}
            <div className="col-12 col-lg-4 px-5">
            <img
                src="/media/images/zero.svg"
                alt="Commission-Free Mutual Funds"
                className="img-fluid mb-4"
                style={{ maxHeight: "180px" }}
            />

            <h3 className="fw-semibold mb-3">Commission-Free Mutual Funds</h3>

            <p className="text-muted lh-lg">
                Invest in direct mutual funds through <strong>Fundly</strong> with no
                commission charges. Discover top-performing funds, diversify your
                portfolio, and grow your wealth with a hassle-free investment
                experience.
            </p>
            </div>
        </div>
    </div>
  )
}

export default Brokerage