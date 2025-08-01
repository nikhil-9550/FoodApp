import React, { useState, useEffect } from 'react';
import axios from 'axios';
import "./App.css"
import Shimmer from './Shimmer';
import { useDispatch } from 'react-redux';
import { addtoCart } from '../Reducer';
import { useNavigate } from 'react-router-dom';
function Dishes() {
    let dispatch = useDispatch();
    const navigate = useNavigate();

    const [dishNName, setDishName] = useState("")
    const [dishes, setDishes] = useState([])


    function ShowShimmerEfffect() {
        return <div class="row row-cols-1 row-cols-md-4 g-4">
            <Shimmer />
        </div>
    }
    useEffect(() => {
        setDishes([])
        axios.get(`https://www.swiggy.com/dapi/restaurants/search/v3?lat=17.4485835&lng=78.39080349999999&str=${dishNName}&trackingId=undefined&submitAction=SUGGESTION&queryUniqueId=1aebbe32-01f8-8a0e-0f99-ba39e18a63f5`)
            .then((res) => {
                console.log(res.data?.data?.cards[1].groupedCard?.cardGroupMap?.DISH
                )
                if (res.data?.data?.cards[1].groupedCard?.cardGroupMap?.DISH) {
                    setDishes(res.data?.data?.cards[1].groupedCard?.cardGroupMap?.DISH?.cards.slice(1))
                }
            })
    }, [dishNName])



    return (
        <>
            <div class="container" style={{ marginTop: "150px" }}>

                <h3>Dishes</h3>
                <input
                    value={dishNName}
                    onChange={(e) => {
                        setDishName(e.target.value);
                    }}
                    style={{ marginTop: "30px", marginBottom: "50px" }}
                    className="form-control form-control-lg"
                    type="text"
                    placeholder="Search Resutarents"
                    aria-label=".form-control-lg example"
                />
            </div>
            <div className='container'>
                    {dishNName != "" && dishes.length == 0 ? <ShowShimmerEfffect /> :
                                        <div className="row row-cols-1 row-cols-sm-1 row-cols-md-2 row-cols-lg-4 g-4 ">

                      {  dishes.map((item, i) => {
                            return <div className='col'>
                                <div className='card'>
                                    <div className='row p-4'>
                                        <h4>{item?.card?.card?.restaurant?.info?.name}</h4>
                                        <p >  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                        </svg>
                                            {item?.card?.card?.restaurant?.info?.avgRating ? item?.card?.card?.restaurant?.info?.avgRating : item?.card?.card?.restaurant?.info?.avgRatingString}
                                            <div><button
                                            onClick={()=>{
                                            navigate(`/restaurant/${ item?.card?.card?.restaurant?.info?.id}` )   
                                            }}
                                            >View restaurant</button></div>
                                            <span style={{ marginLeft: "50px" }}><i class="fa-solid fa-motorcycle"></i> {item?.card?.card?.restaurant?.info?.sla?.slaString}   </span></p>
                                    </div>


                                    <div class="row ">
                                        <div class="col-md-5">
                                            <img
                                                src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${item?.card?.card?.info?.imageId}`}
                                                class="img-fluid rounded-start dishes-img" alt="..." />
                                            <div style={{ textAlign: "center", marginTop: "10px" }}> <button
                                                    onClick={()=>{
                                                            dispatch(addtoCart({
                                                                Name : item?.card?.card?.info?.name,
                                                                Price : item?.card?.card?.info?.price ? item?.card?.card?.info?.price / 100 : item?.card?.card?.info?.defaultPrice / 100,
                                                                Image : `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${item?.card?.card?.info?.imageId}`
                                                            }))
                                                    }}
                                            >Add to cart</button></div>
                                        </div>
                                        <div class="col-md-8">
                                            <div class="card-body">
                                                <h5 class="card-title">{item?.card?.card?.info?.name}</h5>
                                                <p class="card-text">{item?.card?.card?.info?.price ? item?.card?.card?.info?.price / 100 : item?.card?.card?.info?.defaultPrice / 100}rupees</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>


                            </div>




                        })}


                </div>}


           </div> 
        </>
    );
}

export default Dishes;
