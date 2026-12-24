import React from "react";
import { useState, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./ActionWindow.css";

const BuyActionWindow = ({ uid, price })=> {
  const [stockQuantity, setStockQuantity] = useState("1");
  const { closeBuyWindow } = useContext(GeneralContext);

  const totalPrice = stockQuantity * price;

  const handleBuyClick = () => {
    try{
      axios.post("http://localhost:8080/placeOrder", 
        {
          name: uid,
          qty: stockQuantity,
          price: price,
          mode: "BUY",
        },
        {
          withCredentials: true,
        }
      )

      window.dispatchEvent(new Event("holdingsUpdated"));
      closeBuyWindow();
    } catch (err) {
      console.log("Buy order failed:", err.response?.data || err.message);
    }
  };

  const handleCancelClick = () => {
    closeBuyWindow();
  };

  const handleQuantityChange = (e) => {
    const value = e.target.value;

    if (value === "") {
      setStockQuantity("");
    } else if (/^[1-9]\d*$/.test(value)) {
      setStockQuantity(Number(value));
    }
  };

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              step="1"
              onChange={handleQuantityChange}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              value={price}
              readOnly
            />
          </fieldset>
        </div>
        <div className="options">
          <span>Total: ₹{totalPrice.toFixed(2)}</span>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹{totalPrice.toFixed(2)}</span>
        <div>
          <button className="btn btn-blue" onClick={handleBuyClick}>
            Buy
          </button>
          <button className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default BuyActionWindow;