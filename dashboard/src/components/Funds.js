import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Funds = () => {
  const [funds, setFunds] = useState(null);
  const [amount, setAmount] = useState("");

  useEffect(() => {
    const fetchFunds = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/funds",
          { withCredentials: true }
        );

        setFunds(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchFunds();
  }, []);

  if (!funds) {
    return <p>Loading funds...</p>;
  }

  const handleAddFunds = async () => {
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      alert("Enter a valid amount");
      return;
    }

    try {
      await axios.post(
        "http://localhost:8080/addFunds",
        { amount: Number(amount) },
        { withCredentials: true }
      );

      setAmount("");

      const response = await axios.get(
        "http://localhost:8080/funds",
        { withCredentials: true }
      );

      setFunds(response.data);

      alert("Funds added successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add funds");
    }
  };

  const handleWithdrawFunds = async () => {
    if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      alert("Enter a valid amount");
      return;
    }

    try {
      await axios.post(
        "http://localhost:8080/withdrawFunds",
        { amount: Number(amount) },
        { withCredentials: true }
      );

      setAmount("");

      const response = await axios.get(
        "http://localhost:8080/funds",
        { withCredentials: true }
      );

      setFunds(response.data);

      alert("Funds withdrawn successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to withdraw funds");
    }
  };

  return (
    <>
      <div className="funds">
        <p>Instant, zero-cost fund transfers with UPI</p>
        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button className="btn btn-green" onClick={handleAddFunds}>
          Add funds
        </button>
        
        <button className="btn btn-blue" onClick={handleWithdrawFunds}>
          Withdraw
        </button>
      </div>

      <div className="row">
        <div className="col">
          <span>
            <p>Equity</p>
          </span>

          <div className="table">
            <div className="data">
              <p>Available margin</p>
              <p className="imp colored">
                {funds.availableMargin.toFixed(2)}
              </p>
            </div>

            <div className="data">
              <p>Used margin</p>
              <p className="imp">
                {funds.usedMargin.toFixed(2)}
              </p>
            </div>

            <div className="data">
              <p>Available cash</p>
              <p className="imp">
                {funds.availableCash.toFixed(2)}
              </p>
            </div>

            <hr />

            <div className="data">
              <p>Opening Balance</p>
              <p>{funds.balance.toFixed(2)}</p>
            </div>

            <div className="data">
              <p>Payin</p>
              <p>0.00</p>
            </div>

            <div className="data">
              <p>SPAN</p>
              <p>0.00</p>
            </div>

            <div className="data">
              <p>Delivery margin</p>
              <p>0.00</p>
            </div>

            <div className="data">
              <p>Exposure</p>
              <p>0.00</p>
            </div>

            <div className="data">
              <p>Options premium</p>
              <p>0.00</p>
            </div>

            <hr />

            <div className="data">
              <p>Collateral (Liquid funds)</p>
              <p>0.00</p>
            </div>

            <div className="data">
              <p>Collateral (Equity)</p>
              <p>0.00</p>
            </div>

            <div className="data">
              <p>Total Collateral</p>
              <p>0.00</p>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="commodity">
            <p>You don't have a commodity account</p>
            <Link className="btn btn-blue">Open Account</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Funds;