const map = L.map('map').setView([18.5204, 73.8567], 12); // Pune

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Example coordinates for heat points
const heatPoints = [
  [18.5204, 73.8567],
  [18.5304, 73.8667],
  [18.5104, 73.8467],
  [18.5250, 73.8700]
];

// Create red heat markers for "Before"
const beforeLayer = L.layerGroup(
  heatPoints.map(([lat, lng]) =>
    L.circle([lat, lng], {
      radius: 400,
      color: 'red',
      fillColor: 'red',
      fillOpacity: 0.4
    })
  )
);

// Create green markers for "After"
const afterLayer = L.layerGroup(
  heatPoints.map(([lat, lng]) =>
    L.circle([lat, lng], {
      radius: 400,
      color: '#28cb9f',
      fillColor: '#28cb9f',
      fillOpacity: 0.5
    })
  )
);

// Show "Before" by default
beforeLayer.addTo(map);

// Radio toggle logic
document.querySelectorAll('input[name="view"]').forEach(radio => {
  radio.addEventListener('change', e => {
    if (e.target.value === 'before') {
      map.removeLayer(afterLayer);
      beforeLayer.addTo(map);
    } else {
      map.removeLayer(beforeLayer);
      afterLayer.addTo(map);
    }
  });
});

// 🌡️ Detect user location and show alerts
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(success, error);
} else {
  L.popup()
    .setLatLng([18.5204, 73.8567])
    .setContent("⚠️ Geolocation not supported by this browser.")
    .openOn(map);
}

function success(position) {
  const userLat = position.coords.latitude;
  const userLng = position.coords.longitude;

  // Mark user's location
  const userMarker = L.marker([userLat, userLng]).addTo(map)
    .bindPopup("📍 You are here").openPopup();

  map.setView([userLat, userLng], 14);

  // Check proximity to heat zones
  const threshold = 0.005; // ~500m
  const isHotSpot = heatPoints.some(([lat, lng]) => {
    const distance = Math.sqrt((lat - userLat) ** 2 + (lng - userLng) ** 2);
    return distance < threshold;
  });

  if (isHotSpot) {
    L.popup()
      .setLatLng([userLat, userLng])
      .setContent("🌡️ <b>Heat Alert!</b><br>You’re in a high-heat area.<br>💧 Stay hydrated & 🌳 plant more trees!")
      .openOn(map);
  }
}

function error(err) {
  console.warn(`Geolocation error (${err.code}): ${err.message}`);

  // Center map at Pune if no location
  map.setView([18.5204, 73.8567], 12);

  // On-map popup for blocked access
  L.popup()
    .setLatLng([18.5204, 73.8567])
    .setContent("⚠️ Location access blocked.<br>Please enable location to get personalized heat alerts 🌿")
    .openOn(map);
}
