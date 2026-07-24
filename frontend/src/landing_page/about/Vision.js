import React from 'react'

function Team() {
  return (
    <div className="container py-3 px-3">
        <div className="row py-3">
            <div className="col px-5">
                <h2 className="fs-3 fw-semibold">Vision</h2>
            </div>
        </div>

        <div className="row align-items-center">
            <div className="col-lg-4 text-center mb-4 mb-lg-0">
            <img
                src="/media/images/founder.jpg" 
                alt="Founder"
                className="img-fluid rounded-circle"
                style={{ width: "250px", height: "250px", objectFit: "cover" }}
            />

            <h4 className="mt-4 mb-1">Ishika Bhardwaj</h4>
            <p className="text-muted">Founder, CEO</p>
            </div>

            <div className="col-lg-8 px-lg-5">
            <p className="text-muted lh-lg">
                StockFlow was founded with a vision to simplify investing and make
                financial markets accessible to everyone. Built with a technology-first
                approach, the platform empowers investors through real-time market
                insights, portfolio tracking, and intuitive analytics.
            </p>

            <p className="text-muted lh-lg">
                Passionate about finance and software development, Ishika created
                StockFlow to bridge the gap between complex market data and everyday
                investors. Every feature is designed to provide a seamless, reliable,
                and user-friendly investing experience.
            </p>

            <p className="text-muted lh-lg">
                As StockFlow continues to evolve, the focus remains on building
                innovative tools that make investing simpler, smarter, and more
                transparent for everyone.
            </p>
            </div>
        </div>
    </div>
  )
}

export default Team
