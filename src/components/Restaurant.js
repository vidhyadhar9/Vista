import React from 'react'
import '../../index.css';
import {CDN_URL} from '../utils/constant';




const Restaurant = (props)=>{
  const data = props.data;
  console.log(data);
  return (
    <div className="restaurant">
      <div className="card">
          <img className="res-logo" src={CDN_URL + data.info.cloudinaryImageId} alt="" />
          <h3>Restaurant Name:{data.info.name}</h3>
          <h4>Cusine:{data.info.cuisines.map(c => c).join(", ")}</h4>
          <h4>Rating:{data.info.avgRating}</h4>
      </div>
    </div>
  )
}


export default Restaurant;