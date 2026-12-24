import React, { useState, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./ActionWindow.css";

const SellActionWindow = ({ uid, price }) => {
  const [stockQuantity, setStockQuantity] = useState("1");
  const { closeSellWindow } = useContext(GeneralContext);

  const totalPrice = Number(stockQuantity || 0) * price;

  const handleSellClick = async () => {
    if (!/^[1-9]\d*$/.test(stockQuantity)) {
      alert("Enter a valid quantity");
      return;
    }

    try {
      await axios.post(
        "http://localhost:8080/placeOrder", 
        {
          name: uid,
          qty: Number(stockQuantity),
          price: price,
          mode: "SELL",
        },
        {
          withCredentials: true
        }
      );

      window.dispatchEvent(new Event("holdingsUpdated"));
      closeSellWindow();
    } catch (error) {
      alert(error.response?.data?.message || "Sell failed");
    }
  };

  return (
    <div className="container" id="sell-window">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="text"
              inputMode="numeric"
              value={stockQuantity}
              onChange={(e) => {
                if (/^\d*$/.test(e.target.value)) {
                  setStockQuantity(e.target.value);
                }
              }}
            />
          </fieldset>

          <fieldset>
            <legend>Price</legend>
            <input type="number" value={price} readOnly />
          </fieldset>
        </div>

        <div className="options">
          <span>Total: ₹{totalPrice.toFixed(2)}</span>
        </div>
      </div>

      <div className="buttons">
        <span>Total value ₹{totalPrice.toFixed(2)}</span>
        <div>
          <button className="btn btn-blue" onClick={handleSellClick}>
            Sell
          </button>
          <button className="btn btn-grey" onClick={closeSellWindow}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;