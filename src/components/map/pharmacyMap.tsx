import {useEffect, useState} from 'react';
import {MapContainer, TileLayer, Marker, Popup, useMap, ZoomControl} from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L, {type LeafletEventHandlerFnMap} from 'leaflet';
import type {Eczane} from "../../types/eczane.ts";
import {formatDate} from "../../utils/dateUtils.ts";
import MapController from "./mapController.tsx";
import {DefaultIcon, SelectedIcon, userIcon} from "./mapIcons.tsx";
import {callEczane, openEczaneOnMap} from "../../services/api.ts";
import {useTheme} from "../../contexts/ThemeContext.tsx";
import {LocateFixed} from "lucide-react";

// Varsayılan ikonu ayarla
L.Marker.prototype.options.icon = DefaultIcon;

const ChangeView = ({center}: { center: [number, number] }) => {
    const map = useMap();
    useEffect(() => {
        map.setView(center, 13);
    }, [center, map]);
    return null;
};

interface PharmacyMapProps {
    eczaneler: Eczane[];
    selectedEczane: Eczane | null;
    onMarkerClick?: (eczane: Eczane) => void;
}

export const PharmacyMap = (props: PharmacyMapProps) => {
    const { theme } = useTheme();
    const {eczaneler, selectedEczane, onMarkerClick} = props;
    const izmirMerkez: [number, number] = [38.4237, 27.1428];
    const [userLocation, setUserLocation] = useState<[number, number] | null>(null);

    const getEczanePopupContent = (eczane: Eczane) => (
        <div className="p-1 min-w-[150px]">
            <h3 className="font-bold text-gray-900 border-b pb-1 mb-1">{eczane.Adi}</h3>
            <p className="text-xs text-gray-700 mb-2 leading-tight">{eczane.Adres}</p>
            <div className="flex flex-col gap-1.5">
                <div className="flex flex-col gap-2 sm:flex-col pb-3">
                    <button
                        type="button"
                        onClick={() => callEczane(eczane)}
                        aria-label={`${eczane.Adi} telefonla ara`}
                        className="flex-1 bg-red-600 text-white text-center py-2.5 rounded-lg font-bold text-xs min-h-[44px] hover:bg-red-700 transition-colors">
                        Ara
                    </button>
                    <button
                        type="button"
                        onClick={() => openEczaneOnMap(eczane)}
                        aria-label={`${eczane.Adi} konumunu Google Haritalar'da aç`}
                        className="flex-1 bg-slate-900 text-white py-2.5 rounded-lg font-bold text-xs min-h-[44px] hover:bg-slate-800 transition-colors">
                        Haritada aç
                    </button>
                </div>
                <div className="flex justify-between items-center text-[11px] text-slate-500">
                    <span>{formatDate(eczane.Tarih)}</span>
                    <span className="font-bold text-red-800 uppercase">{eczane.Bolge}</span>
                </div>
                {eczane.BolgeAciklama && (
                    <div
                        className="p-1.5 bg-amber-50 border border-amber-100 rounded text-[11px] text-amber-900 italic">
                        {eczane.BolgeAciklama}
                    </div>
                )}
            </div>
        </div>
    );

    const getEczanelerWithValidCoords = (eczane: Eczane) => {
        const lat = parseFloat(eczane.LokasyonX);
        const lng = parseFloat(eczane.LokasyonY);

        if (isNaN(lat) || isNaN(lng)) return null;

        const isSelected = selectedEczane?.Adi === eczane.Adi;

        const handlers: LeafletEventHandlerFnMap = {
            click: () => onMarkerClick?.(eczane)
        };

        return (
            <Marker
                key={`${eczane.Adi}-${lat}-${lng}`}
                position={[lat, lng]}
                icon={isSelected ? SelectedIcon : DefaultIcon}
                title={eczane.Adi}
                alt={eczane.Adi}
                zIndexOffset={isSelected ? 1000 : 0}
                eventHandlers={handlers}
            >
                <Popup className="custom-popup">
                    {getEczanePopupContent(eczane)}
                </Popup>
            </Marker>
        );
    };

    const LocationButton = ({ userLocation }: { userLocation: [number, number] | null }) => {
        const map = useMap();

        const handleClick = () => {
            if (userLocation) {
                map.flyTo(userLocation, 15, {
                    duration: 1.5
                });
            } else {
                alert("Konumunuz henüz alınamadı. Lütfen izin verdiğinizden emin olun.");
            }
        };

        return (
            <div className="leaflet-bottom leaflet-right !mb-24 !ml-3">
                <div className="leaflet-control">
                    <button
                        type="button"
                        onClick={handleClick}
                        aria-label="Konumuma Dön"
                        className="bg-white dark:bg-slate-800 min-w-[44px] min-h-[44px] flex items-center justify-center p-3 rounded-lg shadow-md border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all active:scale-90 group"
                        title="Konumuma Dön"
                    >
                        <LocateFixed
                            size={22}
                            className={userLocation ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'}
                        />
                    </button>
                </div>
            </div>
        );
    };

    const getUserMarker = () => {
        if (!userLocation) return null;

        return (
            <Marker position={userLocation} icon={userIcon}>
                <Popup>Buradasınız</Popup>
            </Marker>
        );
    };

    useEffect(() => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((position) => {
                setUserLocation([position.coords.latitude, position.coords.longitude]);
            });
        }
    }, []);

    const cartoApiKey = import.meta.env.VITE_CARTO_API_KEY;

    let tileUrl = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
    let tileAttribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
    let isOsmDark = false;

    if (cartoApiKey) {
        tileUrl = theme === 'dark'
            ? `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=${cartoApiKey}`
            : `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${cartoApiKey}`;
        tileAttribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';
    } else if (theme === 'dark') {
        isOsmDark = true;
    }

    return (
        <div className="h-full w-full relative z-0 min-h-[100vh] transition-colors">
            <MapContainer
                center={izmirMerkez}
                zoom={11}
                style={{height: '100%', width: '100%'}}
                zoomControl={false}
            >
                <TileLayer
                    key={`${tileUrl}-${theme}`}
                    url={tileUrl}
                    attribution={tileAttribution}
                    className={isOsmDark ? "osm-dark-tiles" : undefined}
                    maxZoom={19}
                />

                <MapController selectedEczane={selectedEczane}/>
                {userLocation && <ChangeView center={userLocation}/>}
                <ZoomControl position="bottomright"/>
                <LocationButton userLocation={userLocation} />

                {eczaneler.map(getEczanelerWithValidCoords)}
                {userLocation && getUserMarker()}
            </MapContainer>
        </div>
    );
};