import { useEffect, useState } from "react";

function WeatherForm({ onSearch, coords }) {
    const [lat, setLat] = useState(coords?.lat || "");
    const[lng, setLng] = useState(coords?.lng || "");
    
    useEffect(() => {
        if (coords) {
        setLat(coords.lat);
        setLng(coords.lng);
    }
    }, [coords]);
 

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("lat", lat, "lng", lng);
        onSearch(lat, lng);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Latitude"
                value={lat}
                onChange={ (e) => setLat(e.target.value)}
            />
            <input 
                type="text"
                placeholder="Longitude"
                value={lng}
                onChange={(e) => setLng(e.target.value)}
            />
        
            <button type="submit">Search</button>
        </form>
    );
}

export default WeatherForm;