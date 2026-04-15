mapboxgl.accessToken = 'pk.eyJ1IjoibGNtMTAwMzAiLCJhIjoiY21uaTJ1c2lwMDh0aDJ3b2Z4bjUxMjZqciJ9.dwT1gelvqXmJmSNUpUGdnw';
const map = new mapboxgl.Map({
    container: 'map-container',
    style: 'mapbox://styles/mapbox/standard', // Use the standard style for the map
    projection: 'globe', // display the map as a globe
    zoom: 11, // initial zoom level, 0 is the world view, higher values zoom in
    center: [-73.99034, 40.76500] // center the map on this longitude and latitude
});


//Add zoom and rotation controls to the map.
map.addControl(new mapboxgl.NavigationControl());

const icecreamShops = [
    {
        "name": "Soft Swerve Ice Cream",
        "latitude": 40.7181664,
        "longitude": -73.9911935,
        "type": "Ice Cream"
    },
    {
        "name": "Taiyaki NYC Japanese Ice Cream",
        "latitude": 40.7179112,
        "longitude": -73.9988653,
        "type": "Ice Cream"
    },
    {
        "name": "Sugar Hill Creamery",
        "latitude": 40.804028,
        "longitude": -73.947784,
        "type": "Ice Cream"
    },
    {
        "name": "Caffè Panna",
        "latitude": 40.7370091,
        "longitude": -73.9867455,
        "type": "Ice Cream"
    },
    {
        "name": "The Original Chinatown Ice Cream Factory",
        "latitude": 40.7154373,
        "longitude": -73.9981539,
        "type": "Ice Cream"
    },
    {
        "name": "il laboratorio del gelato",
        "latitude": 40.7220845,
        "longitude": -73.9871545,
        "type": "Ice Cream"
    },
    {
        "name": "Amorino Gelato - Times Square",
        "latitude": 40.7595326,
        "longitude": -73.9883524,
        "type": "Ice Cream"
    },
    {
        "name": "Morgenstern's BANANAS",
        "latitude": 40.721583,
        "longitude": -73.9930434,
        "type": "Ice Cream"
    },
    {
        "name": "Sant Ambroeus Gelateria",
        "latitude": 40.7234824,
        "longitude": -73.9964503,
        "type": "Ice Cream"
    },
    {
        "name": "Ray's Candy Store",
        "latitude": 40.726249,
        "longitude": -73.983575,
        "type": "Ice Cream"
    },
    {
        "name": "Pinkberry - 9th Ave",
        "latitude": 40.7588411,
        "longitude": -73.9920701,
        "type": "Frozen Yogurt"
    },
    {
        "name": "Pinkberry - 2nd Ave",
        "latitude": 40.757886,
        "longitude": -73.9666127,
        "type": "Frozen Yogurt"
    },
    {
        "name": "Mimi's Frozen Yogurt - Greenwich Village",
        "latitude": 40.7335799,
        "longitude": -73.9932701,
        "type": "Frozen Yogurt"
    },
    {
        "name": "Mimi's Frozen Yogurt - SoHo",
        "latitude": 40.7223813,
        "longitude": -73.9968912,
        "type": "Frozen Yogurt"
    },
    {
        "name": "Yogurt Club",
        "latitude": 40.7780861,
        "longitude": -73.9568277,
        "type": "Frozen Yogurt"
    },
    {
        "name": "Chobani SoHo",
        "latitude": 40.7258068,
        "longitude": -74.0011341,
        "type": "Frozen Yogurt"
    },
    {
        "name": "Culture Yogurt - West Village",
        "latitude": 40.7333296,
        "longitude": -73.9991583,
        "type": "Frozen Yogurt"
    },
    {
        "name": "Red Mango - Fulton St",
        "latitude": 40.7099703,
        "longitude": -74.00671,
        "type": "Frozen Yogurt"
    },
    {
        "name": "Downtown Yogurt World Trade Center",
        "latitude": 40.7115663,
        "longitude": -74.0114261,
        "type": "Frozen Yogurt"
    },
    {
        "name": "16 Handles - Upper East Side",
        "latitude": 40.7726,
        "longitude": -73.9566,
        "type": "Frozen Yogurt"
    }
]

icecreamShops.forEach((shop) => {
    const marker = new mapboxgl.Marker({
        color: shop.type === "Ice Cream" ? '#f43f5e' : '#6366f1',
        scale: 0.7
    }).setLngLat([shop.longitude, shop.latitude]).addTo(map);
    const popup = new mapboxgl.Popup({ offset: 25 }).setText(shop.name);
    marker.setPopup(popup);
});

