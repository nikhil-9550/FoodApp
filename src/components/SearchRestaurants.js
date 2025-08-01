import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Shimmer from './Shimmer';

function SearchRestaurants() {
    let navigate = useNavigate();
    let [restaurantName, setRestaurantName] = useState("");
    let [restaurants, setRestaurants] = useState([]);

    useEffect(() => {
        setRestaurants([])
        if (restaurantName.trim() === "") return;
        axios.get(`https://www.swiggy.com/dapi/restaurants/search/v3?lat=17.4485835&lng=78.39080349999999&str=${restaurantName}&trackingId=undefined&submitAction=ENTER&queryUniqueId=d0b85b1f-1420-1b6c-da94-097038f8411d&selectedPLTab=RESTAURANT`)
            .then((res) => {
                if (res?.data?.data?.cards[0]?.groupedCard?.cardGroupMap?.RESTAURANT?.cards) {
                    setRestaurants(res?.data?.data?.cards[0]?.groupedCard?.cardGroupMap?.RESTAURANT?.cards);
                }
                console.log(res?.data?.data?.cards[0]?.groupedCard?.cardGroupMap?.RESTAURANT?.cards);
            });
    }, [restaurantName]);
     function ShowShimmerEfffect() {
        return <div class="row row-cols-1 row-cols-md-4 g-4">
            <Shimmer />


        </div>
    }

    return (
        <>
            <h1 style={{ textAlign: "center", marginTop: "100px" }}>SearchRestaurants</h1>
            <div class="container">
                <input
                    value={restaurantName}
                    onChange={(e) => {
                        setRestaurantName(e.target.value);
                    }}
                    style={{ marginTop: "30px", marginBottom: "50px" }}
                    className="form-control form-control-lg"
                    type="text"
                    placeholder="Search Resutarents"
                    aria-label=".form-control-lg example"
                />
            </div>

            {restaurants.length == 0 && restaurantName != "" ? <ShowShimmerEfffect/> :
            <div class="container">
                <div class="row row-cols-1 row-cols-md-4 g-4">
                    {restaurants.map((restaurant, i) => {
                        return <div
                            onClick={() => {
                                navigate(`/restaurant/${restaurant?.card?.card?.info?.id}`);
                            }}
                            class="col" key={i}>
                            <div class="card h-100">
                                <img src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${restaurant?.card?.card?.info?.cloudinaryImageId}`} class="card-img-top restaurant-img" alt="..." />
                                <div class="card-body">
                                    <h5 class="card-title">{restaurant?.card?.card?.info?.name}</h5>
                                    <p class="card-text">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                        </svg>
                                        <span style={{ marginLeft: "10px", marginRight: "20px" }}>
                                            {restaurant?.card?.card?.info?.avgRating ? restaurant?.card?.card?.info?.avgRating : restaurant?.card?.card?.info?.avgRatingString}
                                        </span>
                                        <span style={{ marginLeft: "10px" }}><i class="fa-solid fa-motorcycle"></i></span>
                                        <span style={{ marginLeft: "10px" }}>{restaurant?.card?.card?.info?.sla?.slaString}</span>
                                    </p>
                                    <p>{restaurant?.card?.card?.info?.cuisines?.slice(0, 4).join(",")}</p>
                                    <p class="card-text">{restaurant?.card?.card?.info?.locality}</p>
                                </div>
                            </div>
                        </div>
                    })}
                </div>
                </div>
            }
        </>
    )
}

export default SearchRestaurants;
