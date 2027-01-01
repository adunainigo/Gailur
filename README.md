<p align="center"><img src="icono.svg" width="96" alt="Mendix logo"></p>

<h1 align="center">Mendix</h1>

<p align="center">A 3D mountain map for planning hikes in Ordesa, Picos de Europa and the Basque Country.<br>
<a href="https://adunainigo.github.io/Mendixx/"><b>Open the app</b></a></p>

![2D map of the GR 11 through the Ordesa valley, with route details and elevation profile](docs/map-2d.jpg)

| Ordesa valley | Route to Vega de Urriellu | Txindoki summit |
| --- | --- | --- |
| ![3D view of the Ordesa valley and Monte Perdido](docs/ordesa-3d.jpg) | ![3D view of a route in Picos de Europa with its elevation profile](docs/route-3d.jpg) | ![3D view of Txindoki and nearby summits](docs/summit-3d.jpg) |

<sub>Screenshots: map data © OpenStreetMap contributors, SRTM; 2D map style © OpenTopoMap (CC BY-SA); trail overlay © Waymarked Trails; aerial imagery PNOA CC BY 4.0 scne.es and IGN France.</sub>

## Features

- **Linked 3D and 2D maps** with aerial imagery and topographic layers
- **Waymarked trails** (GR, PR, SL) and equipped passages, with distance, ascent, estimated time and elevation profile
- **58 Basque summits and 21 mountain huts**, plus towns and villages
- **Sunlight by date and time**, to see which slopes face the sun
- **3D fly-through** of any route
- **Your own GPX files**, which stay on your device
- **Phone-friendly**: installable, with your position on the map and routes saved for offline use

The interface is in Spanish.

## Safety

Mendix is a planning aid, not a navigation tool. Trail data is crowdsourced and may be incomplete or out of date; times and ascents are estimates. Check conditions locally before you go.

## Data sources

| Data | Source | Licence |
| --- | --- | --- |
| Trails, huts, summits, places | [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors | ODbL |
| Aerial imagery and topographic map, Spain | [PNOA and MTN, IGN / SCNE](https://www.scne.es) | CC BY 4.0 |
| Aerial imagery, France | [IGN France, Géoplateforme](https://geoservices.ign.fr) | Licence Ouverte 2.0 |
| Satellite background | [Sentinel-2 cloudless](https://s2maps.eu), EOX (modified Copernicus Sentinel data 2016) | CC BY 4.0 |
| 2D map | [OpenTopoMap](https://opentopomap.org) | CC BY-SA |
| Trail overlay | [Waymarked Trails](https://hiking.waymarkedtrails.org) | CC BY-SA |
| Elevation | [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) | See source attributions |
| Basque summits | [Basque Mountain Federation (EMF)](https://emf.eus), 2018 catalogue | © EMF |
| Town locations | [GeoNames](https://www.geonames.org) | CC BY 4.0 |
| Spain–France border | [Natural Earth](https://www.naturalearthdata.com) | Public domain |

Built with [MapLibre GL JS](https://maplibre.org) and [Leaflet](https://leafletjs.com).
