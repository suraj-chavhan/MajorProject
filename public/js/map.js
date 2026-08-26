const map = L.map("map").setView(
    [coordinates[1], coordinates[0]],
    9
);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

L.marker([coordinates[1], coordinates[0]])
    .addTo(map)
    .bindPopup("<h3>Listing Location</h3>")
    .openPopup();