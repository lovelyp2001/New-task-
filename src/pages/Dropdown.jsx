import { useState } from "react";
import { data } from "../country.js";

const Countrylist = () => {
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  

  const selectedCountry = data.find((item) => item.country === country);

  const selectedState = selectedCountry?.states.find((s) => s.name === state);

   

  return (

    <div className="container">

      <select value={country} onChange={(e) => {
          setCountry(e.target.value);
        }}>

        <option value="">Select Country</option>
        {data.map((item) => (
          <option key={item} value={item.country}>{item.country}</option>
        ))}
      </select>

 <br /> <br /> <br />

      <select value={state}disabled={!country} onChange={(e) => {
          setState(e.target.value);
        }}>

        <option value="">Select State</option>
        {selectedCountry?.states.map((s,index) => (
          <option key={index} value={s.name}>{s.name}</option>
        ))}
      </select>

 <br /> <br /> <br />
   
      <select value={city} disabled={!state} onChange={(e) =>{ setCity(e.target.value)}}>
        <option value="">Select City</option>
        {selectedState?.cities.map((city,index) => (
          <option key={index} value={city}> {city} </option>
        ))}
      </select>

    </div>
  );
};

export default Countrylist;