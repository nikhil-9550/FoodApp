import { useState, useEffect } from 'react'
import axios from 'axios';
import { useParams } from 'react-router-dom'
import "./App.css"
import {  useDispatch } from 'react-redux';
import {addtoCart} from '../Reducer'
function RestaurantsSpecification() {
  let dispatch = useDispatch(); 
   let { id } = useParams();
    const [foodData, setFoodData] = useState([])
    

    useEffect(() => {
        axios.get(`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=17.3684658&lng=78.53159409999999&restaurantId=${id}`)
            .then((res) => {
                setFoodData(res.data?.data?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.slice(1))
            })
    }, [])


    return (
        <>
            <div className='container'>
            { foodData && foodData.length > 0 ? foodData.map((foodData , i)=>{
return (
    <>
    <h3 style={{marginTop : "100px"}}>{foodData?.card?.card?.title} -{foodData?.card?.card?.itemCards?.length}</h3>
<div class="row row-cols-1 row-cols-md-6 g-4" style={{marginTop : "15px"}}>
     {foodData?.card?.card?.itemCards?.map((foodData, i) => {
                        return <div class="col">
                            <div class="card h-100">
                                <img src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${foodData?.card?.info.imageId}`} class="card-img-top food-card" alt="..." />
                                <div class="card-body">
                                    <h5 class="card-title">{foodData?.card?.info.name}</h5>
                                    {foodData?.card?.info.isVeg ?<><span id = "veg-display"> </span> <span> Veg </span></>  : <> <span id = "non-veg-display"></span> <span> Non Veg</span> 
                                    </>} 
                                    <span style={{marginLeft:"10px"}}><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-star-fill" viewBox="0 0 16 16">
                                    <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                                </svg> {foodData?.card?.info?.ratings?.aggregatedRating?.rating}  </span> <br></br>
                                    <p style={{marginBottom : "10px"}}> <b>Price :</b> {foodData?.card?.info.price ? foodData?.card?.info.price/100 :foodData?.card?.info?.defaultPrice}rupees   </p>
                                    <small class="card-text">{foodData?.card?.info?.description?.slice(0,60)}.......</small>
                              <button onClick={()=>{                               
                                 let cartItem ={
                                    Name : foodData?.card?.info.name,
                                    Price :foodData?.card?.info.price ? foodData?.card?.info.price/100 : foodData?.card?.info?.defaultPrice,
                                    Image :`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${foodData?.card?.info.imageId}`,
                                }
                                       
                                dispatch(addtoCart(cartItem))

                              }}>Add to cart</button>
                                </div>
                            </div>
                        </div>
                   })}
    
 </div>   
    
    </>
)




            }) :""}
                    
                
                   


                </div>
            

        </>)
}

export default RestaurantsSpecification;