import React, {useState} from 'react'
import {Tooltip, Grow} from '@mui/material';
import {KeyboardArrowDown, KeyboardArrowUp} from '@mui/icons-material';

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
    </li>
  )
}

export default WatchListItem
