import React from 'react'

function ValueAddedServicesTable() {
  const rows = [
    { service: 'Tickertape', freq: 'Monthly / Quarterly / Annual', charges: 'Free: 0 | Pro: 249 / 699 / 2399' },
    { service: 'Basket', freq: 'Per transaction', charges: 'Buy & Invest More: 100 | SIP: 10' },
    { service: 'StockFlow Connect', freq: 'Monthly', charges: 'Connect: 500 | Personal: Free' },
  ]

  return (
    <div className="container px-3 mb-5">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <h3 className="fw-semibold mb-4">Charges for optional value added services</h3>
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>Service</th>
                  <th>Billing Frequency</th>
                  <th>Charges</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td>{r.service}</td>
                    <td>{r.freq}</td>
                    <td>{r.charges}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ValueAddedServicesTable