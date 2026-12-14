import boundary from "./kz.js";
import { centers, km } from "./math.js";
export async function country({ $, values, live, regions, show }) {
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "/maplibre-gl.css";
  document.head.append(css);
  const lib = await import("./maplibre-gl.mjs");
  const map = new lib.Map({
    container: "geomap",
    style: {
      version: 8,
      sources: {
        kz: {
          type: "geojson",
          data: { type: "Feature", properties: {}, geometry: boundary },
        },
      },
      layers: [
        {
          id: "bg",
          type: "background",
          paint: { "background-color": "#0b1c15" },
        },
        {
          id: "country",
          type: "fill",
          source: "kz",
          paint: { "fill-color": "#204b37" },
        },
        {
          id: "line",
          type: "line",
          source: "kz",
          paint: { "line-color": "#96b88f", "line-width": 1.1 },
        },
      ],
    },
    center: [67, 48],
    zoom: 3,
    pitch: 44,
    scrollZoom: false,
    attributionControl: false,
  });
  map.addControl(new lib.NavigationControl({ visualizePitch: true }));
  const markers = [];
  const render = () => {
    const v = values($("#geo")),
      list = live.filter(
        (x) =>
          (!v.cat || x.category === v.cat - 1) &&
          km(v.origin, x.region) <= v.radius,
      );
    const keys = [...new Set([v.origin, ...list.map((x) => x.region)])];
    markers.splice(0).forEach((m) => m.remove());
    const features = keys.map((i) => {
      const items = list.filter((x) => x.region === i),
        [lat, lon] = centers[i];
      const el = document.createElement("button");
      el.className = "geoLabel";
      el.textContent = items.length;
      el.dataset.region = regions[i];
      el.setAttribute("aria-label", regions[i] + " · " + items.length);
      el.onclick = () => {
        if (items.length) show(items);
      };
      if (!items.length) el.disabled = true;
      markers.push(
        new lib.Marker({
          element: el,
          anchor: "bottom",
          offset: [0, i === 1 ? -32 : -5],
        })
          .setLngLat([lon, lat])
          .addTo(map),
      );
      const ring = Array.from({ length: 17 }, (_, j) => [
        lon + 0.28 * Math.cos((j * Math.PI) / 8),
        lat + 0.19 * Math.sin((j * Math.PI) / 8),
      ]);
      ring[16] = ring[0];
      return {
        type: "Feature",
        properties: { n: items.length, origin: i === v.origin },
        geometry: { type: "Polygon", coordinates: [ring] },
      };
    });
    const data = { type: "FeatureCollection", features };
    if (map.getSource("lots")) map.getSource("lots").setData(data);
    else {
      map.addSource("lots", { type: "geojson", data });
      map.addLayer({
        id: "bars",
        source: "lots",
        type: "fill-extrusion",
        paint: {
          "fill-extrusion-color": [
            "case",
            ["get", "origin"],
            "#d4ad62",
            "#b8d96a",
          ],
          "fill-extrusion-height": ["*", 35000, ["get", "n"]],
        },
      });
    }
  };
  const fit = () =>
    map.fitBounds(
      [
        [46, 40],
        [88, 55.8],
      ],
      { padding: 24, duration: 0, pitch: 42 },
    );
  map.on("load", () => {
    fit();
    render();
    $("#geo").addEventListener("input", render);
  });
  map.on("resize", fit);
}
