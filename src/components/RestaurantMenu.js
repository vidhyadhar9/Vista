
import React from 'react'
import { useEffect,useState } from 'react'
import { useParams } from 'react-router-dom';


const RestaurantMenu = () => {
    const { id } = useParams();
    console.log("id",id);
    const [menu, setMenu] = useState(null);
    useEffect(() => {
        fetchMenu();
    }, []);
    const fetchMenu = async () => {
        const data = await fetch(`https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.4492973&lng=78.3650231&restaurantId=${id}`);
        const json = await data.json();
        console.log("json",json?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards[5]?.card?.card?.itemCards || []);

        setMenu(json?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards[5]?.card?.card?.itemCards|| []);
    }
    if(!menu) return <h1>Loading...</h1>;

  return (
      
      <div>
        
       

        {
            menu.map((item) => (
                <div key={item.card.info.id}>
                    <h3>{item.card.info.name}</h3>
                    <h2>{item.card.info.price}</h2>
                </div>
            ))}
    </div>
  )
}


export default RestaurantMenu;