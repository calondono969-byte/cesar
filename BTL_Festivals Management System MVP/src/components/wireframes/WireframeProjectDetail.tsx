import React from 'react';

export default function WireframeProjectDetail() {
  return (
    <div className="p-6 space-y-6 bg-white text-black">
      {/* Back Navigation */}
      <div className="flex items-center space-x-4">
        <div className="w-32 h-8 border border-black"></div>
      </div>

      {/* Project Header */}
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <div className="w-64 h-8 bg-gray-200"></div>
              <div className="w-16 h-6 border border-black"></div>
              <div className="w-20 h-6 border border-black"></div>
            </div>
            
            <div className="flex items-center space-x-4 text-sm">
              <div className="w-32 h-4 bg-gray-200"></div>
              <span>•</span>
              <div className="w-24 h-4 bg-gray-200"></div>
            </div>

            <div className="flex space-x-2">
              <div className="w-16 h-6 border border-black"></div>
              <div className="w-12 h-6 border border-black"></div>
              <div className="w-14 h-6 border border-black"></div>
            </div>
          </div>

          <div className="flex space-x-3">
            <div className="w-20 h-8 border border-black"></div>
            <div className="w-24 h-8 border border-black"></div>
            <div className="w-32 h-8 bg-gray-200 border border-black"></div>
          </div>
        </div>

        {/* Project Metadata */}
        <div className="border border-black p-4">
          <div className="grid grid-cols-4 gap-6">
            <div className="space-y-1">
              <div className="w-12 h-4 bg-gray-200"></div>
              <div className="w-32 h-5 bg-gray-200"></div>
              <div className="w-20 h-4 bg-gray-100"></div>
            </div>
            <div className="space-y-1">
              <div className="w-16 h-4 bg-gray-200"></div>
              <div className="w-28 h-5 bg-gray-200"></div>
              <div className="w-16 h-4 bg-gray-100"></div>
            </div>
            <div className="space-y-1">
              <div className="w-12 h-4 bg-gray-200"></div>
              <div className="w-24 h-5 bg-gray-200"></div>
              <div className="w-36 h-4 bg-gray-100"></div>
            </div>
            <div className="space-y-1">
              <div className="w-12 h-4 bg-gray-200"></div>
              <div className="w-20 h-5 bg-gray-200"></div>
              <div className="w-24 h-4 bg-gray-100"></div>
            </div>
          </div>
          
          <div className="border-t border-black mt-4 pt-4">
            <div className="w-32 h-4 bg-gray-200 mb-2"></div>
            <div className="w-full h-8 bg-gray-100"></div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((card) => (
            <div key={card} className="border border-black p-4">
              <div className="w-32 h-4 bg-gray-200 mb-3"></div>
              <div className="w-24 h-8 bg-gray-200 mb-1"></div>
              <div className="w-16 h-4 bg-gray-100"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="space-y-4">
        <div className="flex border-b border-black">
          {['Presupuesto', 'Compras', 'Freelos', 'Checkpoints', 'Archivos'].map((tab, index) => (
            <div key={tab} className={`px-4 py-2 border-r border-black ${index === 0 ? 'bg-gray-200' : ''}`}>
              {tab}
            </div>
          ))}
        </div>

        {/* Tab Content - Budget Table */}
        <div className="border border-black">
          {/* Table Header */}
          <div className="border-b border-black p-3 bg-gray-50 grid grid-cols-10 gap-2 text-sm">
            <div>Tipo</div>
            <div>Categoría</div>
            <div>Recurso</div>
            <div>Detalle</div>
            <div>Cant Plan</div>
            <div>Valor Plan</div>
            <div>Cant Ejec</div>
            <div>Valor Ejec</div>
            <div>Desviación</div>
            <div>Estado</div>
          </div>

          {/* Table Rows */}
          {[1, 2, 3, 4].map((row) => (
            <div key={row} className="border-b border-black p-3 grid grid-cols-10 gap-2 text-sm">
              <div className="w-12 h-6 border border-black"></div>
              <div className="w-16 h-6 border border-black"></div>
              <div className="w-24 h-4 bg-gray-200"></div>
              <div className="w-32 h-4 bg-gray-200"></div>
              <div className="w-8 h-4 bg-gray-200"></div>
              <div className="w-20 h-4 bg-gray-200"></div>
              <div className="w-8 h-4 bg-gray-200"></div>
              <div className="w-20 h-4 bg-gray-200"></div>
              <div>
                <div className="w-16 h-6 border border-black mb-1"></div>
                <div className="w-20 h-4 bg-gray-200"></div>
              </div>
              <div className="w-20 h-6 border border-black"></div>
            </div>
          ))}
        </div>

        {/* Category Summary Cards */}
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3].map((card) => (
            <div key={card} className="border border-black p-4">
              <div className="w-40 h-4 bg-gray-200 mb-3"></div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <div className="w-20 h-4 bg-gray-100"></div>
                  <div className="w-16 h-4 bg-gray-200"></div>
                </div>
                <div className="flex justify-between">
                  <div className="w-24 h-4 bg-gray-100"></div>
                  <div className="w-16 h-4 bg-gray-200"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}