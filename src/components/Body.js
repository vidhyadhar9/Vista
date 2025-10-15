import React from 'react';
import Restaurant from './Restaurant';
import { useState,useEffect } from 'react';
import '../../index.css';
import { Link } from 'react-router-dom';

const Body = () => {
  console.log("body rendered");
  const [restaurants, setRestaurants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filtered, setFiltered] = useState([]);
  useEffect(() => {
   const cached = sessionStorage.getItem("restaurants");

  if (cached && cached !== "undefined") {
    // ✅ Only parse valid JSON
    try {
      const parsed = JSON.parse(cached);
      setRestaurants(parsed);
      setFiltered(parsed);
    } catch (e) {
      console.error("Failed to parse cached restaurants:", e);
      fetchData(); 
    }
  } else {
    fetchData();
  }
  }, []);
  const fetchData = async () => {
    const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=17.4492973&lng=78.3650231&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");
    const json = await data.json();
    const res = json?.data?.cards[2]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    setRestaurants(res);
    setFiltered(res);
    sessionStorage.setItem("restaurants",JSON.stringify(res));
    console.log("data",res);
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
            <Link to={"/restaurant/" + restaurant.info.id} key={restaurant.info.id}>
              <Restaurant data={restaurant} />
            </Link>
          ))}
        </div>
      </div>
  )
}



export default Body;