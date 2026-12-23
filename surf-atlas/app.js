
// Initialize the Leaflet map
const map = L.map('map', {
    minZoom: 11,
    maxZoom: 16,
    zoomSnap: 0.25,
    zoomDelta: 0.5,
    maxBoundsViscosity: 1
});

// Define the geographic extent of our shaded relief
const reliefBounds = [
    [11.1076633, -86.2502289],
    [11.5752251, -85.6497574]
];

// Add the shaded relief as a raster overlay
const reliefLayer = L.imageOverlay(
   'data/sjds_relief_expanded.png',
    reliefBounds,
    {
        attribution: 'Terrain: <a href="https://registry.opendata.aws/terrain-tiles/">Mapzen/AWS Terrain Tiles</a> | Boundaries: geoBoundaries, Natural Earth'
    }
).addTo(map);

// Zoom to our study area
map.fitBounds(reliefBounds);

// Add a metric scale bar
L.control.scale({
    imperial: false
}).addTo(map);

// Function to load a GeoJSON file
async function loadGeoJSON(file) {
    const response = await fetch(file);

    if (!response.ok) {
        throw new Error(`Unable to load ${file}`);
    }

    return response.json();
}

// Load and display vector layers
async function addVectorLayers() {

    // Load our three datasets
    const coastalRoads = await loadGeoJSON(
        'data/coastal_roads.geojson'
    );

    const allRoads = await loadGeoJSON(
        'data/roads.geojson'
    );

    const surfLocations = await loadGeoJSON(
        'data/surf_locations.geojson'
    );

    // Add curated secondary roads
  const coastalRoadLayer = L.geoJSON(coastalRoads, {
        filter: feature =>
            feature.properties.map_class !== 'costanera',

        style: {
            color: '#9C826B',
            weight: 1.2,
            opacity: 0.85
        },

        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
    }).addTo(map);

    // Add Carretera Costanera
const highwayLayer = L.geoJSON(allRoads, {
        filter: feature =>
            feature.properties.map_class === 'costanera',

        style: {
            color: '#EB9C35',
            weight: 2.5,
            opacity: 1
        },

        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
    }).addTo(map);

  
// Add surf locations
const surfLayer = L.geoJSON(surfLocations, {

    pointToLayer: function(feature, latlng) {
        return L.circleMarker(latlng, {
            radius: 6,
            fillColor: '#DA354F',
            color: '#FFFFFF',
            weight: 1.5,
            fillOpacity: 1
        });
    },

    onEachFeature: function(feature, layer) {

        const p = feature.properties;

        // Create the beach profile
        const popup = document.createElement('div');
        popup.className = 'surf-popup';

        const heading = document.createElement('h3');
        heading.textContent = p.name;
        popup.appendChild(heading);

        const fields = {
            'Break type': p.break_type,
            'Wave direction': p.wave_direction,
            'Skill level': p.skill_level,
            'Access': p.access_notes
        };

        for (const [label, value] of Object.entries(fields)) {
            const row = document.createElement('p');
            row.textContent = `${label}: ${value || 'Not recorded'}`;
            popup.appendChild(row);
        }

        const description = document.createElement('p');
        description.textContent = p.description || '';
        popup.appendChild(description);

        // Enable clickable beach profiles
        layer.bindPopup(popup, {
            maxWidth: 300
        });

        // Display beach name on hover
        const label = document.createElement('span');
        label.textContent = p.name;
        
layer.bindTooltip(label, {
    permanent: true,
    direction: 'left',
    offset: [-22, 0],
    opacity: 1,
    className: 'surf-label'
});

    }


    }).addTo(map);
// Retain the full extent even when the visible surf features are filtered.
const studyBounds = surfLayer.getBounds();
const mobileScreen = window.matchMedia('(max-width: 600px)');

function fitSurfView(bounds = studyBounds) {
    if (!bounds.isValid()) return;
    map.fitBounds(bounds, {
        paddingTopLeft: mobileScreen.matches ? [24, 48] : [100, 45],
        paddingBottomRight: [24, 40],
        maxZoom: 13,
        animate: false
    });
}

fitSurfView();

// Keep panning within the terrain coverage
map.setMaxBounds(reliefBounds);

// Label San Juan del Sur
L.marker([11.2529, -85.8705], {
    icon: L.divIcon({
        className: 'town-label',
        html: '<span>SAN JUAN DEL SUR</span>',
        iconSize: [0, 0]
    }),
    interactive: false
}).addTo(map);

    // Create the map layer control
    L.control.layers(null, {

        '<span class="legend-dot"></span> Surf Locations':
            surfLayer,

        '<span class="legend-highway"></span> Carretera Costanera':
            highwayLayer,

        '<span class="legend-road"></span> Coastal Roads':
            coastalRoadLayer,

        '<span class="legend-relief"></span> Shaded Relief':
            reliefLayer

    }, {
        position: 'topright',
       collapsed: window.innerWidth < 700
    }).addTo(map);

// Get the skill classification for each beach
const getSkill = feature =>
    String(feature.properties.skill_level || 'Not recorded').trim();

// Extract unique skill levels from our dataset
const skillLevels = [...new Set(
    surfLocations.features.map(getSkill)
)].sort();

// Create the skill-level filter
const skillFilter = L.control({
    position: 'topleft'
});

skillFilter.onAdd = function() {

    const container = L.DomUtil.create(
        'div', 'skill-filter'
    );

    const label = document.createElement('label');
    label.textContent = 'Filter by skill level';
    label.htmlFor = 'skillSelect';
    container.appendChild(label);

    const select = document.createElement('select');
    select.id = 'skillSelect';

    select.add(new Option('All levels', 'all'));

    skillLevels.forEach(level => {
        select.add(new Option(level, level));
    });

    container.appendChild(select);

    const count = document.createElement('div');
    count.className = 'beach-count';
    count.setAttribute('role', 'status');
    count.textContent = `${surfLocations.features.length} beaches`;
    container.appendChild(count);

    // Update visible beaches when selection changes
    select.addEventListener('change', function() {

        const selected = select.value;

        const filtered = surfLocations.features.filter(
            feature => selected === 'all' ||
                getSkill(feature) === selected
        );

        map.closePopup();

        surfLayer.clearLayers();
        surfLayer.addData({
            type: 'FeatureCollection',
            features: filtered
        });

        count.textContent =
            `${filtered.length} of ${surfLocations.features.length} beaches`;

        // Reframe the filtered beaches; All levels restores the original extent.
        fitSurfView(selected === 'all' ? studyBounds : surfLayer.getBounds());
    });

    L.DomEvent.disableClickPropagation(container);
    L.DomEvent.disableScrollPropagation(container);

    return container;
};

skillFilter.addTo(map);

// Position the filter according to screen size
const filterElement = skillFilter.getContainer();
const desktopParent = filterElement.parentElement;
const mobileHost = document.getElementById('mobile-filter-host');
function positionFilter() {

    if (mobileScreen.matches) {
        mobileHost.appendChild(filterElement);
    } else {
        desktopParent.appendChild(filterElement);
    }

    requestAnimationFrame(() => {
        map.invalidateSize();

        fitSurfView(surfLayer.getBounds().isValid() ? surfLayer.getBounds() : studyBounds);
    });
}

positionFilter();

mobileScreen.addEventListener('change', positionFilter);


}

// Execute the function
addVectorLayers().catch(console.error);

