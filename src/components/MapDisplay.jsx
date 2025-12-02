import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

function MapDisplay({coords, onMapClick}) {
    
    const mapStyle = {
        height: "300px",
        width: "100%"
    };

    const center = coords || {
        lat: 39.8283,
        lng: -98.5795
    };

    const handleMapClick = (event) => {
        const lat = event.latLng.lat();
        const lng = event.latLng.lng();
        onMapClick(lat, lng);
    };

    return (
        <LoadScript googleMapsApiKey="AIzaSyAFftRTb_2p-BPsZlyIc1nW9KJV98ryQ1k">
            <GoogleMap mapContainerStyle={mapStyle}
                center={center} 
                zoom={10}
                onClick={handleMapClick}>
                {coords && <Marker position={center} />}

            </GoogleMap>
        </LoadScript>
    );
}

export default MapDisplay;