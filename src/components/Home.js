import React , {useState , useEffect} from 'react'
import axios from "axios";
import './App.css';
import IntialComponent from "./IntialComponent";
import LocationComponent from "./LocationComponent";
import './App.css'

function Home() {
      let [restaurants, setRestaurants] = useState([]);
      const [location, setLocation] = useState({ lat: "17.37240", long: "78.43780" });
      const [restaurantName, setRestaurantName] = useState("");
      const [fillterdRestaurants, setFillteredRestaurants] = useState([])
    
      useEffect(() => {
        axios.get(`https://www.swiggy.com/dapi/restaurants/list/v5?lat=${location.lat}&lng=${location.long}&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING`).then(
          (res) => {
            setRestaurants(res.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
            console.log(res.data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
          }
        );
      }, [location]);
    
      useEffect(() => {
        let fillterResult = restaurants.filter((restaurant, i) => {
          return restaurant.info.name.toLowerCase().includes(restaurantName.toLowerCase());
        });
        setFillteredRestaurants(fillterResult);
      }, [restaurantName]);
  return (
    <div className="container-fluid">
      
        <h1 style={{ textAlign: "center", marginTop: '30px' }}>FOOD APP</h1>
      <div className='container' >  
        <input
          value={restaurantName}
          onChange={(e) => {
            setRestaurantName(e.target.value);
          }}
          style={{ marginTop: "30px"  , width:"500px"}}
          className="form-control form-control-lg offset-5"
          type="text"
          placeholder="Search Resutarents"
          aria-label=".form-control-lg example"
        />
        </div>
        <div className="container-fluid">
          <div className="row">
            <LocationComponent setLocation={setLocation}
            setRestaurants ={setRestaurants}
            />
            <IntialComponent
              fillterdRestaurants={fillterdRestaurants}
              restaurants={restaurants}
              restaurantName={restaurantName} />
          </div>
        </div>
      </div>
  )
}

export default Home