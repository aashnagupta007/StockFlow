import React, {useState} from 'react'
import { useContext } from "react";
import GeneralContext from "./GeneralContext";
import { Tooltip, Grow } from '@mui/material';
import { KeyboardArrowDown, KeyboardArrowUp, BarChartOutlined, MoreHoriz } from '@mui/icons-material';

function WatchListItem({stock}) {
    const [showActions, setShowActions] = useState(false);
    const handleMouseEnter = (event)=> {
      setShowActions(true);
    };
    const handleMouseLeave = (event)=> {
      setShowActions(false);
    };

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className='item'>
        <p className={stock.isDown ? 'down' : 'up'}>{stock.name}</p>
        <div className='item-info'>
          <span className='percent'>{stock.percent}</span>
          {stock.isDown ? <KeyboardArrowDown className='down'/> : <KeyboardArrowUp className='up'/>}
          <span className='price'>{stock.price}</span>
        </div>
      </div>
      {showActions && <WatchListActions uid={stock.name} price={stock.price}/>}
    </li>
  )
}

const WatchListActions = ({uid, price})=> {
  const { openBuyWindow, openSellWindow } = useContext(GeneralContext);

  return(
    <span className="actions">
      <span>
        <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow}>
          <button className="buy" onClick={() => openBuyWindow(uid, price)}>Buy</button>
        </Tooltip>
        <Tooltip title="Sell (S)" placement="top" arrow TransitionComponent={Grow}>
          <button className="sell" onClick={() => openSellWindow(uid, price)}>Sell</button>
        </Tooltip>
        <Tooltip title="Chart (C)" placement="top" arrow TransitionComponent={Grow}>
          <button className="action">
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
        <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
          <button className="action">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
}

export default WatchListItem
