import React, {useState, useEffect} from "react";
import axios from "axios";
import {watchlist} from '../data/data';
import WatchListItem from "./WatchListItem";
import { PieChart } from "./PieChart";

const WatchList = () => {
  const [watchlistData, setWatchlistData] = useState(watchlist);

  const stockSymbols = {
    INFY: "INFY.NS",
    ONGC: "ONGC.NS",
    TCS: "TCS.NS",
    KPITTECH: "KPITTECH.NS",
    QUICKHEAL: "QUICKHEAL.NS",
    WIPRO: "WIPRO.NS",
    "M&M": "M&M.NS",
    RELIANCE: "RELIANCE.NS",
    HUL: "HINDUNILVR.NS"
  };

  useEffect(() => {
    const fetchStockPrices = async () => {
      try {
        const symbols = watchlist.map(
          (stock) => stockSymbols[stock.name]
        );

        const response = await axios.post(
          "http://localhost:8080/api/stocks/quotes",
          { symbols }
        );

        setWatchlistData((prevWatchlist) =>
          prevWatchlist.map((stock) => {
            const symbol = stockSymbols[stock.name];

            const quote = response.data.find(
              (item) => item.symbol === symbol
            );

            if (!quote || quote.price == null) {
              return stock;
            }

            return {
              ...stock,
              price: quote.price,
              percent: `${quote.changePercent.toFixed(2)}%`,
              isDown: quote.changePercent < 0
            };
          })
        );

      } catch (error) {
        console.log("Error fetching stock prices:", error);
      }
    };

    fetchStockPrices();

    const interval = setInterval(fetchStockPrices, 300000);

    return () => clearInterval(interval);

  }, []);

  const labels = watchlistData.map((stock)=> stock.name);
  const colorPalette = [
    "#6366F1", "#06B6D4", "#10B981", "#F59E0B", "#EC4899",
    "#8B5CF6", "#14B8A6", "#F97316", "#3B82F6", "#84CC16",
    "#E879F9", "#EF4444", "#0EA5E9", "#A855F7", "#D946EF",
    "#22C55E", "#EAB308", "#FB7185", "#64748B", "#2DD4BF",
    "#C084FC", "#FB923C", "#4ADE80", "#818CF8", "#F472B6",
    "#38BDF8", "#A3E635", "#FBBF24", "#E11D48", "#7C3AED"
  ];
  const data = {
    labels,
    datasets: [
      {
        label: 'Price',
        data: watchlistData.map((stock)=> stock.price),
        /* backgroundColor: [
          'rgba(255, 99, 132, 0.2)',
          'rgba(54, 162, 235, 0.2)',
          'rgba(255, 206, 86, 0.2)',
          'rgba(75, 192, 192, 0.2)',
          'rgba(153, 102, 255, 0.2)',
          'rgba(255, 159, 64, 0.2)'
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(255, 159, 64, 1)'
        ], */

        backgroundColor: watchlist.map(
          (_, index) => `${colorPalette[index % colorPalette.length]}33`
        ),

        borderColor: watchlist.map(
          (_, index) => colorPalette[index % colorPalette.length]
        ),

        borderWidth: 1
      }
    ] 
  }

  //Search
  const [searchText, setSearchText] = useState("");
  const filteredWatchlist = watchlistData.filter((stock) =>
    stock.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <span className="counts"> {filteredWatchlist.length} / 50</span>
      </div>

      <ul className="list">
        {filteredWatchlist.map((stock, index)=> {
          return(
            <WatchListItem stock={stock} key={index}/>
          );
        })}
      </ul>

      <PieChart data={data} />
    </div>
  );
};

export default WatchList;