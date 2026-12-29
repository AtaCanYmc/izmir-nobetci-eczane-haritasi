import { useEffect } from "react";
import type { Eczane } from "../../types/eczane.ts";
import { openEczaneOnMap, callEczane } from "../../services/api.ts";
import { formatPhone } from "../../utils/textUtils.ts";
import { X } from "lucide-react";
import { useAnalytics } from "../../hooks/useAnalytics.ts";

interface PharmacyDetailsCardProps {
    selectedEczane: Eczane | null;
    setSelectedEczane: (eczane: Eczane | null) => void;
}

export const PharmacyDetailsCard = ({ selectedEczane, setSelectedEczane }: PharmacyDetailsCardProps) => {
    const { trackEvent } = useAnalytics();

    useEffect(() => {
        if (!selectedEczane) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setSelectedEczane(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [selectedEczane, setSelectedEczane]);

    if (!selectedEczane) return null;

    const handleCall = () => {
        trackEvent('call_pharmacy', { pharmacy: selectedEczane.Adi });
        callEczane(selectedEczane);
    };

    const handleDirections = () => {
        trackEvent('get_directions', { pharmacy: selectedEczane.Adi });
        openEczaneOnMap(selectedEczane);
    };

    return (
        <>
            {/* Desktop Panel */}
            <div className="absolute bottom-8 right-8 z-[1000] w-80 hidden md:block animate-in fade-in slide-in-from-bottom-8">
                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 relative transition-colors">
                    <button
                        type="button"
                        onClick={() => setSelectedEczane(null)}
                        aria-label="Eczane detaylarını kapat"
                        className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                        <X size={20} />
                    </button>
                    <div className="mb-4 pr-6">
                        <h2 className="font-bold text-xl text-slate-900 dark:text-white">{selectedEczane.Adi}</h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-semibold">{selectedEczane.Bolge}</p>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-1 leading-relaxed">{selectedEczane.Adres}</p>
                    <p className="text-base font-bold tabular-nums text-slate-900 dark:text-white mb-5">{formatPhone(selectedEczane.Telefon)}</p>
                    <div className="flex gap-2">
                        <button
                            onClick={handleCall}
                            className="flex-1 bg-red-600 dark:bg-red-700 text-white text-center py-3 min-h-[44px] rounded-lg font-bold text-sm hover:bg-red-700 dark:hover:bg-red-800 transition-colors"
                        >
                            Ara
                        </button>
                        <button
                            onClick={handleDirections}
                            className="flex-1 bg-slate-900 dark:bg-slate-700 text-white py-3 min-h-[44px] rounded-lg font-bold text-sm hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors"
                        >
                            Haritada aç
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Sheet Backdrop */}
            <div 
                className="md:hidden fixed inset-0 z-[1010] bg-black/40 dark:bg-black/60 backdrop-blur-sm animate-in fade-in transition-colors"
                onClick={() => setSelectedEczane(null)}
            ></div>

            {/* Mobile Bottom Sheet */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 z-[1015] bg-white dark:bg-slate-900 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] transform transition-transform duration-300 animate-in slide-in-from-bottom-full border-t border-slate-100 dark:border-slate-800">
                <div className="w-12 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mt-3 mb-2" />
                <div className="p-6 pt-2 relative">
                    <button
                        type="button"
                        onClick={() => setSelectedEczane(null)}
                        aria-label="Eczane detaylarını kapat"
                        className="absolute top-2 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                        <X size={24} />
                    </button>
                    <div className="mb-4 pr-8">
                        <h2 className="font-bold text-2xl text-slate-900 dark:text-white">{selectedEczane.Adi}</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-semibold">{selectedEczane.Bolge}</p>
                    </div>
                    <p className="text-base text-slate-600 dark:text-slate-300 mb-1 leading-relaxed">
                        {selectedEczane.Adres}
                    </p>
                    <p className="text-lg font-bold tabular-nums text-slate-900 dark:text-white mb-6">{formatPhone(selectedEczane.Telefon)}</p>
                    <div className="flex gap-3 mt-4 mb-2">
                        <button
                            onClick={handleCall}
                            className="flex-1 bg-red-600 dark:bg-red-700 text-white text-center py-4 rounded-lg font-bold text-sm active:scale-95 transition-all"
                        >
                            Ara
                        </button>
                        <button
                            onClick={handleDirections}
                            className="flex-1 bg-slate-900 dark:bg-slate-700 text-white py-4 rounded-lg font-bold text-sm active:scale-95 transition-all"
                        >
                            Haritada aç
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};
