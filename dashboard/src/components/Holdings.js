import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { VerticalBarChart } from "./VerticalBarChart";
//import {holdings} from '../data/data';

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);
  useEffect(()=> {
    const fetchHoldings = async () => {
        try {
            const res = await axios.get(
                "http://localhost:8080/allHoldings",
                {
                  withCredentials: true
                }
            )

            setAllHoldings(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const fetchPrices = async () => {
        try {
            const res = await axios.get(
                "http://localhost:8080/api/stocks/holdings-quotes",
                {
                    withCredentials: true
                }
            );

            setAllHoldings((prevHoldings) =>
                prevHoldings.map((stock) => {
                    const symbol = stock.name === "HUL"
                        ? "HINDUNILVR.NS"
                        : `${stock.name}.NS`;

                    const quote = res.data.find(
                        (item) => item.symbol === symbol
                    );

                    if (!quote || quote.error || quote.price == null) {
                        return stock;
                    }

                    const netChange =
                        ((quote.price - stock.avg) / stock.avg) * 100;

                    return {
                        ...stock,
                        price: quote.price,
                        net: `${netChange.toFixed(2)}%`,
                        day: `${quote.changePercent >= 0 ? "+" : ""}${quote.changePercent.toFixed(2)}%`,
                        isLoss: quote.changePercent < 0
                    };
                })
            );

        } catch (error) {
            console.log(error);
        }
    };

    const loadData = async () => {
        await fetchHoldings();
        await fetchPrices();
    };

    loadData();

    const interval = setInterval(() => {
        fetchPrices();
    }, 300000);

    window.addEventListener("holdingsUpdated", loadData);

    return () => {
        clearInterval(interval);
        window.removeEventListener("holdingsUpdated", loadData);
    };
  }, [])

  //Make data for VerticalBarChart (refer to VerticalBarChart component for data structure)
  const labels = allHoldings.map((subarray)=> subarray["name"]);
  const data = {
    labels,
    datasets: [
      {
        label: 'Stock Price',
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: 'rgba(255, 99, 132, 0.5)'
      },
    ]
  }

  const totalInvestment = allHoldings.reduce(
      (total, stock) => total + stock.avg * stock.qty,
      0
  );

  const currentValue = allHoldings.reduce(
      (total, stock) => total + stock.price * stock.qty,
      0
  );

  const totalPnL = currentValue - totalInvestment;

  const pnlPercent = totalInvestment > 0
      ? (totalPnL / totalInvestment) * 100
      : 0;

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Instrument</th>
            <th>Qty.</th>
            <th>Avg. cost</th>
            <th>LTP</th>
            <th>Cur. val</th>
            <th>P&L</th>
            <th>Net chg.</th>
            <th>Day chg.</th>
          </tr>

          {allHoldings.map((stock, index)=> {
            const curValue = stock.price * stock.qty;
            const profitLoss = curValue - stock.avg * stock.qty;
            const isProfit = profitLoss >= 0;
            const profClass = isProfit ? "profit" : "loss";
            const dayClass = stock.isLoss ? "loss" : "profit";

            return(
              <tr key={index}>
                <td>{stock.name}</td>
                <td>{stock.qty}</td>
                <td>{stock.avg.toFixed(2)}</td>
                <td>{stock.price.toFixed(2)}</td>
                <td>{curValue.toFixed(2)}</td>
                <td className={profClass}>{profitLoss.toFixed(2)}</td>
                <td className={profClass}>{stock.net}</td>
                <td className={dayClass}>{stock.day}</td>
              </tr>
            );
          })}
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>
            {totalInvestment.toFixed(2)}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            {currentValue.toFixed(2)}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={totalPnL >= 0 ? "profit" : "loss"}>
            {totalPnL.toFixed(2)} ({pnlPercent.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>
      </div>

      <VerticalBarChart data={data}/>
    </>
  );
};

export default Holdings;