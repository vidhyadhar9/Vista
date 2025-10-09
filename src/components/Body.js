import React from 'react';
import Restaurant from './Restaurant';
import { useState,useEffect } from 'react';
import '../../index.css';

const Body = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filtered, setFiltered] = useState([]);
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.4492973&lng=78.3650231&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
    const json = await data.json();
    setRestaurants(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants||[]);
    setFiltered(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants||[]);
  }
  return (
     <div className="body-container">
          <div className="search-container">
              <input type="text" className='search-input' placeholder='search' value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              <button className='search-button' onClick={() => {
                const filtered = restaurants.filter(restaurant => restaurant.info.name.toLowerCase().includes(searchTerm.toLowerCase()));
                setFiltered(filtered);
              }}>Search</button>

              <button className='filter-button' onClick={() => {
              const filtered = restaurants.filter(restaurant => restaurant.info.avgRating > 4);
                setFiltered(filtered);
              }}>top rated</button>
            </div>
        <div className='body-container'>
          {filtered?.map((restaurant) => (
            <Restaurant key={restaurant.info.id} data={restaurant} />
          ))}
        </div>
      </div>
  )
}



export default Body;