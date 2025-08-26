import React from 'react';

export default function WireframeProjectsList() {
  return (
    <div className="p-6 space-y-6 bg-white text-black">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-black pb-4">
        <div>
          <div className="w-32 h-6 bg-gray-200 mb-2"></div>
          <div className="w-64 h-4 bg-gray-100"></div>
        </div>
        <div className="flex space-x-3">
          <div className="w-24 h-8 border border-black"></div>
          <div className="w-32 h-8 bg-gray-200 border border-black"></div>
        </div>
      </div>

      {/* Filters */}
      <div className="border border-black p-4 space-y-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1 border border-black h-10"></div>
          <div className="w-32 h-8 border border-black"></div>
          <div className="w-28 h-8 border border-black"></div>
          <div className="w-24 h-8 border border-black"></div>
        </div>
        
        <div className="flex items-center space-x-2 text-sm">
          <span>Filtros activos:</span>
          <div className="w-20 h-6 border border-black"></div>
          <div className="w-24 h-6 border border-black"></div>
        </div>
      </div>

      {/* Table */}
      <div className="border border-black">
        {/* Table Header */}
        <div className="border-b border-black p-3 bg-gray-50 grid grid-cols-12 gap-2 text-sm font-medium">
          <div>Proyecto</div>
          <div>Cliente</div>
          <div>Monday ID</div>
          <div>Estado PEP</div>
          <div>Venue</div>
          <div>Ciudad</div>
          <div>Presupuesto</div>
          <div>Línea Negocio</div>
          <div>PM</div>
          <div>Objetivo</div>
          <div>Tipo Evento</div>
          <div>Estado</div>
        </div>

        {/* Table Rows */}
        {[1, 2, 3, 4, 5].map((row) => (
          <div key={row} className="border-b border-black p-3 grid grid-cols-12 gap-2 text-sm hover:bg-gray-50">
            <div className="w-32 h-4 bg-gray-200"></div>
            <div>
              <div className="w-24 h-4 bg-gray-200 mb-1"></div>
              <div className="flex space-x-1">
                <div className="w-12 h-4 border border-black text-xs"></div>
                <div className="w-12 h-4 border border-black text-xs"></div>
              </div>
            </div>
            <div className="w-20 h-4 bg-gray-200"></div>
            <div className="w-16 h-6 border border-black"></div>
            <div className="w-28 h-4 bg-gray-200"></div>
            <div className="w-20 h-4 bg-gray-200"></div>
            <div className="w-24 h-4 bg-gray-200"></div>
            <div className="w-16 h-4 bg-gray-200"></div>
            <div className="w-28 h-4 bg-gray-200"></div>
            <div className="w-32 h-4 bg-gray-200"></div>
            <div className="w-20 h-4 bg-gray-200"></div>
            <div className="w-16 h-6 border border-black"></div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center text-sm">
        <div className="w-40 h-4 bg-gray-200"></div>
        <div className="flex space-x-2">
          <div className="w-8 h-8 border border-black"></div>
          <div className="w-8 h-8 border border-black"></div>
          <div className="w-8 h-8 border border-black"></div>
        </div>
      </div>
    </div>
  );
}