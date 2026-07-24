import React from 'react'

function AccountOpeningTable() {
  const rows = [
    { type: 'Individual account', charges: 'Free' },
    { type: 'Minor account', charges: 'Free' },
    { type: 'NRI account', charges: '₹ 500' },
    { type: 'HUF account', charges: 'Free (online) / ₹ 500 (offline)' },
    { type: 'Partnership, LLP, and Corporate accounts (offline only)', charges: '₹ 500' },
  ]

  return (
    <div className="container px-3 mb-5">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <h3 className="fw-semibold mb-4">Charges for account opening</h3>
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>Type of account</th>
                  <th>Charges</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td>{r.type}</td>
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

export default AccountOpeningTable