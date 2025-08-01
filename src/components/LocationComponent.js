import React from 'react'
import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'

function LocationComponent({ setLocation , setRestaurants}) {
  let [locationName, setLoactionName] = useState("")
  let [locationSuggestion, setLoactionSuggestion] = useState([])
  useEffect(() => {

    axios.get(`https://www.swiggy.com/dapi/misc/place-autocomplete?input=${locationName}&types=`)
      .then((res) => {
        setLoactionSuggestion(res.data.data)
      })
  }, [locationName])
  const getGeometry = (placeID) => {

    setRestaurants([])
    console.log(placeID)
    axios.get(`https://www.swiggy.com/dapi/misc/address-recommend?place_id=${placeID}`)
      .then((res) => {
        let location = res.data?.data[0].geometry?.location
        console.log(res.data?.data[0].geometry?.location)
        setLocation({lat : location.lat ,long : location.lng })
        setLoactionSuggestion([])
      })
  }
  return (
    <div className="col-2">
      LOCATIONS
      <input class="form-control form-control" 
      value={locationName}
        onChange={(e) => {
          setLoactionName(e.target.value)
        }}
        placeholder='Search Loacations' />
      <div class="list-group">
        {locationSuggestion && locationSuggestion.map((suggestion, i) => {
          return <a
            onClick={() => {
              getGeometry(suggestion.place_id)
            }}
            class="list-group-item list-group-item-action location-list-group">{suggestion.description}</a>
        })}
      </div>
    </div>
  )
}

export default LocationComponent;