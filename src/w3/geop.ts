// WGS84 Geo Positioning, often prefixed geo; geop avoids a clash with OGC GeoSPARQL (http://www.opengis.net/ont/geosparql#)
// See also: https://www.w3.org/2003/01/geo/
export const GEOP = {
    // Classes
    Point: "http://www.w3.org/2003/01/geo/wgs84_pos#Point",
    SpatialThing: "http://www.w3.org/2003/01/geo/wgs84_pos#SpatialThing",
    // Properties
    alt: "http://www.w3.org/2003/01/geo/wgs84_pos#alt",
    lat: "http://www.w3.org/2003/01/geo/wgs84_pos#lat",
    lat_long: "http://www.w3.org/2003/01/geo/wgs84_pos#lat_long",
    location: "http://www.w3.org/2003/01/geo/wgs84_pos#location",
    long: "http://www.w3.org/2003/01/geo/wgs84_pos#long",
} as const;
