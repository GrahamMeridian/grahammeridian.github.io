# San Juan del Sur Surf Atlas

Independent Graham Meridian GIS portfolio project — **in development**.

## Objective

Develop an interactive coastal atlas of six surf locations near San Juan del Sur, Nicaragua, combining location attributes, terrain context and curated coastal roads. The project demonstrates spatial data preparation, QA/QC, cartography and planned browser-based GIS.

## Session 1 — data preparation (checkpoint)

- `data/surf_locations.geojson`: six Point features with preliminary site attributes, source URLs, and location-verification status.
- `data/coastal_roads.geojson`: 468 MultiLineString features, categorized into 372 local, 46 major and 50 coastal-highway features.
- Both layers use geographic longitude/latitude coordinates (CRS84).
- The preliminary project-card visualization is generated from these layers; see `render_thumbnail.py` (Python and Matplotlib). The visualization is rotated for its wide composition and is not a route map.

## Data sources and attribution

Road features contain OpenStreetMap identifiers. Road data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/1-0/). Curated road layer retains original source identifiers. The raw, more complete roads layer is retained in the local project workspace for later development.

Surf-location references are recorded feature-by-feature in `source_url` (Swellping and BestSwell). Site attributes are preliminary compiled research notes and have not been independently verified. The data should not be treated as a forecast, authoritative access information, or surf-safety guidance.

## Session 2 — interactive web mapping (next)

1. Prepare the HTML/CSS/JavaScript workspace and Leaflet map.
2. Load the two GeoJSON layers; style road classes and surf markers.
3. Add site information popups, layer controls and map attribution.
4. Validate positions, attributes and responsive behavior. Document terrain source and geographic extent before adding the relief layer.
5. Publish the working interactive map and update the portfolio case study.

## Limitations

The selected roads are a curated visual inventory, not a validated continuous road or routing network. The surf points are approximate or pending local verification. Access, road conditions, fees and surf conditions are subject to change. This is an educational mapping project, not navigation or safety advice.
