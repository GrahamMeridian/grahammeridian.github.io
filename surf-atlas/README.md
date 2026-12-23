
# San Juan del Sur Surf Atlas

## Project Overview

An interactive geospatial atlas of six surfing destinations
along Nicaragua's Pacific coast, extending from Playa Maderas
to Playa El Coco.

Developed as part of the Graham Meridian GIS portfolio,
the project demonstrates the integration of desktop GIS,
cartographic design and interactive web mapping.

## Published deliverables

- [Interactive Surf Atlas](https://grahammeridian.github.io/surf-atlas/)
- [Map 01 — A3 static PDF](../assets/Surf%20Atlas%20-%20Map%2001.pdf)

The static map was produced in QGIS with matching cartographic symbology, beach callouts, a legend, scale bar, north arrow and source attribution.

## Features

- Custom shaded-relief basemap
- Interactive surf beach profiles
- Dynamic skill-level filtering
- Curated coastal road and access network
- Independent layer visibility controls
- Responsive desktop and mobile layouts

## Technology Stack

- QGIS
- GeoJSON
- HTML5
- CSS3
- JavaScript
- Leaflet.js 1.9.4
- Visual Studio Code
- Git and GitHub Pages

## Methodology

Spatial datasets were prepared and edited in QGIS.
The road network was spatially clipped to prioritize
the coastal highway, beach access roads and urban streets.

Surf destination attributes were standardized and exported
as GeoJSON in WGS 84 (EPSG:4326).

The web application was developed using Leaflet.js,
with custom raster overlays, vector styling, attribute
queries and responsive interface controls.

## Data Sources

- Roads: OpenStreetMap contributors, via Geofabrik.
  Derived road datasets licensed under ODbL 1.0.
  https://www.openstreetmap.org/copyright

- Terrain: Mapzen/AWS Open Data Terrain Tiles.
  https://registry.opendata.aws/terrain-tiles/

- Terrain source attribution:
  https://github.com/tilezen/joerd/blob/master/docs/attribution.md

- Coastline: geoBoundaries, derived from OpenStreetMap.
  https://www.geoboundaries.org/

- Lake boundaries: Natural Earth.
  https://www.naturalearthdata.com/

- Surf locations: SwellPing and BestSwell, supplemented
  by local knowledge. Individual source URLs and location
  verification statuses are retained in the GeoJSON.

## Limitations

Surf locations are approximate. Surf conditions, road
conditions and access arrangements may change.
The atlas is not intended for navigation.

## Author

Isaac Graham | Graham Meridian

December 2026
