import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

function MapDisplay({coords}) {
    if (!coords) return null;

    const mapStyle = {
        height: "300px",
        width: "100%"
    };

    const center = {
        lat: coords.lat,
        lng: coords.lng
    };

    return (
        <LoadScript googleMapsApiKey="AIzaSyAFftRTb_2p-BPsZlyIc1nW9KJV98ryQ1k">
            <GoogleMap mapContainerStyle={mapStyle} center={center} zoom={10}>
                <Marker position={center} />  
            </GoogleMap>
        </LoadScript>
    );
}

export default MapDisplay;