import React from 'react'
import {Link} from 'react-router-dom'
import '../../index.css';
import {CDN_URL} from '../utils/constant';




const Restaurant = (props)=>{
  const data = props.data;
  return (
    <div className="restaurant">
      
        <div className="card">
          <img className="res-logo" src={CDN_URL + data.info.cloudinaryImageId} alt="" />
          <h3>Restaurant Name: {data.info.name}</h3>
          <h4>Cuisine: {data.info.cuisines.join(", ")}</h4>
          <h4>Rating: {data.info.avgRating}</h4>
        </div>
    </div>
  )
}


export default Restaurant;