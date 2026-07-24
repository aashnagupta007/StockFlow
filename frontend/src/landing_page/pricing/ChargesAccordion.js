import React from 'react'

const items = [
  {
    title: 'Securities/Commodities Transaction Tax',
    body: 'A tax levied by the government on transactions executed on exchanges. Applied on both buy and sell for equity delivery, and only on the sell side for intraday and F&O. STT/CTT can often exceed the brokerage charged, so keep a close eye on it.',
  },
  {
    title: 'Transaction / Turnover Charges',
    body: 'Charged by exchanges (NSE, BSE, MCX) on the value of your transactions. Rates vary by segment and exchange group as per current exchange notifications.',
  },
  {
    title: 'Call & Trade',
    body: 'An additional charge of ₹50 per order applies to orders placed through a dealer at StockFlow, including auto square-off orders.',
  },
  {
    title: 'Stamp Charges',
    body: 'Stamp charges are levied by the Government of India as per the Indian Stamp Act, 1899, for transacting in instruments on stock exchanges and depositories.',
  },
  {
    title: 'NRI Brokerage Charges',
    body: 'Non-PIS account: 0.5% or ₹50 per executed order for equity and F&O (whichever is lower). PIS account: 0.5% or ₹200 per executed order for equity (whichever is lower). ₹500 + GST as yearly AMC.',
  },
  {
    title: 'Account with Debit Balance',
    body: 'If the account is in debit balance, orders placed will be charged ₹40 per executed order instead of ₹20.',
  },
  {
    title: "Investor's Protection Fund Trust (IPFT) Charges",
    body: 'Equity & Futures: ₹0.01 per crore + GST of traded value. Options: ₹0.01 per crore + GST of premium value. Currency Futures: ₹0.05 per lakh + GST. Currency Options: ₹2 per lakh + GST of premium.',
  },
  {
    title: 'Margin Trading Facility (MTF)',
    body: 'Interest: 0.04% per day (₹40 per lakh) on the funded amount, applied from T+1 until MTF stocks are sold. Brokerage: 0.3% or ₹20 per executed order, whichever is lower. Pledge charge: ₹15 + GST per pledge / unpledge request per ISIN.',
  },
  {
    title: 'GST',
    body: 'Tax levied by the government on services rendered — 18% of (brokerage + SEBI charges + transaction charges).',
  },
  {
    title: 'SEBI Charges',
    body: '₹10 per crore + GST, charged by the Securities and Exchange Board of India for regulating the markets.',
  },
  {
    title: 'DP (Depository Participant) Charges',
    body: '₹15.34 per scrip (₹3.5 CDSL fee + ₹9.5 StockFlow fee + ₹2.34 GST) is charged when stocks are sold, irrespective of quantity. Female first-holders get ₹0.25 discount on the CDSL fee. Debit transactions of mutual funds & bonds also get an additional ₹0.25 discount.',
  },
  {
    title: 'Pledging Charges',
    body: '₹30 + GST per pledge request per ISIN.',
  },
  {
    title: 'AMC (Account Maintenance Charges)',
    body: 'Free for the first year on new resident individual accounts. BSDA: zero if holding value is under ₹4,00,000. Non-BSDA: ₹300/year + 18% GST, charged quarterly.',
  },
  {
    title: 'Corporate Action Order Charges',
    body: '₹20 + GST for OFS, buyback, takeover, and delisting orders placed through Ledger.',
  },
  {
    title: 'Off-market Transfer Charges',
    body: '₹25 per transaction.',
  },
  {
    title: 'Physical CMR Request',
    body: 'First CMR request is free. Subsequent requests: ₹20 + ₹100 (courier) + 18% GST.',
  },
  {
    title: 'Payment Gateway Charges',
    body: '₹9 + GST (waived for transfers via UPI).',
  },
  {
    title: 'Delayed Payment Charges',
    body: 'Interest at 18% per year (0.05% per day) is levied on the debit balance in your trading account.',
  },
  {
    title: 'Trading using 3-in-1 Account with Block Functionality',
    body: 'Delivery & MTF Brokerage: 0.5% per executed order. Intraday Brokerage: 0.05% per executed order.',
  },
]

function ChargesAccordion() {
  return (
    <div className="container px-3 mb-5">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <h3 className="fw-semibold mb-4">Charges explained</h3>
          <div className="accordion" id="chargesAccordion">
            {items.map((item, i) => (
              <div className="accordion-item" key={i}>
                <h2 className="accordion-header" id={`heading-${i}`}>
                  <button
                    className="accordion-button collapsed"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#collapse-${i}`}
                    aria-expanded="false"
                    aria-controls={`collapse-${i}`}
                  >
                    {item.title}
                  </button>
                </h2>
                <div
                  id={`collapse-${i}`}
                  className="accordion-collapse collapse"
                  aria-labelledby={`heading-${i}`}
                  data-bs-parent="#chargesAccordion"
                >
                  <div className="accordion-body text-muted">{item.body}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChargesAccordion