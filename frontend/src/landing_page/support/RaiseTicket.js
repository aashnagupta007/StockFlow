import React from "react";

const ticketCategories = [
  {
    title: "Account Opening",
    links: [
      "Resident individual",
      "Minor account",
      "NRI account",
      "Company, Partnership & LLP",
    ],
  },
  {
    title: "Your StockFlow Account",
    links: [
      "Profile",
      "Account modification",
      "Nomination",
      "Transfer of shares",
    ],
  },
  {
    title: "Trading & Markets",
    links: [
      "Margin",
      "Order types",
      "Corporate actions",
      "Market timings",
    ],
  },
  {
    title: "Funds",
    links: [
      "Add funds",
      "Withdraw funds",
      "Bank account",
      "Fund transfer status",
    ],
  },
  {
    title: "Portfolio",
    links: [
      "Holdings",
      "Positions",
      "Reports",
      "P&L Statement",
    ],
  },
  {
    title: "Mutual Funds",
    links: [
      "Invest in Mutual Funds",
      "SIP",
      "Redeem Funds",
      "Transactions",
    ],
  },
];

function RaiseTicket() {
  return (
    <section className="py-5 bg-white">
      <div className="container">
        <h2 className="fs-2 fw-semibold mb-5">
          To create a ticket, select a relevant topic
        </h2>

        <div className="row g-4">
          {ticketCategories.map((category) => (
            <div className="col-lg-4 col-md-6" key={category.title}>
              <div
                className="border rounded-3 p-4 h-100"
                style={{ transition: "0.3s" }}
              >
                <h4 className="fw-semibold mb-4">{category.title}</h4>

                <ul className="list-unstyled mb-0">
                  {category.links.map((link) => (
                    <li key={link} className="mb-3">
                      <a
                        href="#"
                        className="d-flex justify-content-between align-items-center text-decoration-none text-secondary"
                      >
                        <span>{link}</span>

                        <i className="fa-solid fa-chevron-right text-primary"></i>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RaiseTicket;