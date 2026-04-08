"use client";
import dynamic from 'next/dynamic';
import 'leaflet/dist/leaflet.css';

// Usamos "any" temporalmente para saltar el error de tipos de TypeScript
const MapContainer = dynamic(() => import('react-leaflet').then((mod) => mod.MapContainer), { ssr: false }) as any;
const TileLayer = dynamic(() => import('react-leaflet').then((mod) => mod.TileLayer), { ssr: false }) as any;
const Marker = dynamic(() => import('react-leaflet').then((mod) => mod.Marker), { ssr: false }) as any;
const Popup = dynamic(() => import('react-leaflet').then((mod) => mod.Popup), { ssr: false }) as any;

export default function Home() {
  const posicionCentral: [number, number] = [-33.0472, -71.6127]; 

  return (
    <main className="h-screen w-full relative">
      {/* Título flotante */}
      <div className="absolute top-5 left-12 z-[1000] bg-white p-4 rounded-xl shadow-2xl border border-slate-200">
        <h1 className="text-2xl font-black text-red-600">ALERTA CIUDADANA</h1>
        <p className="text-slate-500 font-medium">Reportes en tiempo real</p>
      </div>

      <MapContainer center={posicionCentral} zoom={13} style={{ height: '100vh', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        
        <Marker position={[-33.045, -71.610]}>
          <Popup>
            <div className="p-1">
              <b className="text-red-500 text-lg">Actividad detectada</b> <br />
              <span className="text-gray-600">Sector Av. Argentina, Valparaíso.</span>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </main>
  );
}