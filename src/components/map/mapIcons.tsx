import L from "leaflet";

// Eczane tabelasındaki "E" işaretini taşıyan harita iğnesi.
// PNG dışa aktarımı <svg> öğelerini atladığı için data URI olarak <img> içinde çizilir.
const createPinIcon = (fill: string, width: number, height: number) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 28 36"><path d="M4 1h20a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3h-5l-5 8-5-8H4a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3z" fill="${fill}" stroke="#fff" stroke-width="2"/><path d="M9 7h11v3.6h-6.8v1.7h6v3.4h-6v1.7H20V21H9z" fill="#fff"/></svg>`;

    return L.icon({
        iconUrl: `data:image/svg+xml,${encodeURIComponent(svg)}`,
        iconSize: [width, height],
        iconAnchor: [width / 2, height],
        popupAnchor: [0, -height],
    });
};

const DefaultIcon = createPinIcon('#b91c1c', 28, 36);
const SelectedIcon = createPinIcon('#0f172a', 38, 49);

const userIcon = L.divIcon({
    className: 'user-location-marker',
    html: `
    <div class="relative flex items-center justify-center">
      <div class="absolute w-8 h-8 bg-blue-500 rounded-full animate-ping opacity-30"></div>
      <div class="relative w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg"></div>
    </div>
  `,
    iconSize: [32, 32],
    iconAnchor: [16, 16]
});

// eslint-disable-next-line react-refresh/only-export-components
export {userIcon, DefaultIcon, SelectedIcon};