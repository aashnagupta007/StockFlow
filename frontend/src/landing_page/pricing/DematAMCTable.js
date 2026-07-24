import React from 'react'

function DematAMCTable() {
  const rows = [
    { value: 'Up to ₹4 lakh', amc: 'Free' },
    { value: '₹4 lakh – ₹10 lakh', amc: '₹100 per year + 18% GST, charged quarterly' },
    { value: 'Above ₹10 lakh', amc: '₹300 per year + 18% GST, charged quarterly' },
  ]

  return (
    <div className="container px-3 mb-5">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <h3 className="fw-semibold mb-3">Demat AMC (Annual Maintenance Charge)</h3>
          <p className="text-muted">
            Free for the first year*. From the second year onwards, for BSDA accounts:
          </p>
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>Value of holdings</th>
                  <th>AMC</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td>{r.value}</td>
                    <td>{r.amc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-muted small mt-2">
            For a non-BSDA account, AMC is ₹300 per year + 18% GST, charged quarterly,
            regardless of holdings value.
          </p>
          <p className="text-muted small">*Resident individual accounts only.</p>
        </div>
      </div>
    </div>
  )
}

export default DematAMCTable