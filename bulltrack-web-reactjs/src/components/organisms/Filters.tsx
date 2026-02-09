'use client'

import { useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

type FiltroOrigenKey = 'todos' | 'torosPropios' | 'catalogo' | 'favoritos'
type FiltroProductivoKey = 'paraVaquillonas' | 'facilidadParto'

export default function FiltrosProductivos() {
  const [filtrosOrigen, setFiltrosOrigen] = useState({
    todos: true,
    torosPropios: false,
    catalogo: false,
    favoritos: false,
  })

  const [filtrosProductivos, setFiltrosProductivos] = useState({
    paraVaquillonas: false,
    facilidadParto: true,
  })

  const [selectPelajeOpen, setSelectPelajeOpen] = useState(false)

  const toggleFiltroOrigen = (filtro: FiltroOrigenKey) => {
    if (filtro === 'todos') {
      setFiltrosOrigen({
        todos: true,
        torosPropios: false,
        catalogo: false,
        favoritos: false,
      })
    } else {
      setFiltrosOrigen({
        ...filtrosOrigen,
        todos: false,
        [filtro]: !filtrosOrigen[filtro],
      })
    }
  }

  const toggleFiltroProductivo = (filtro: FiltroProductivoKey) => {
    setFiltrosProductivos({
      ...filtrosProductivos,
      [filtro]: !filtrosProductivos[filtro],
    })
  }

  return (
    <div className="w-64 p-3 space-y-6">
      {/* ORIGEN */}

      <h3 className="text-sm font-medium mb-3 uppercase">Filtros activos</h3>
      <div>
        <h3 className="text-sm font-medium mb-3">Origen</h3>
        <div className="space-y-2">
          {/* Todos */}
          <button
            onClick={() => toggleFiltroOrigen('todos')}
            className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all bg-emerald-500/10 ${
              filtrosOrigen.todos
                ? 'border-emerald-500 bg-emerald-500/10'
                : 'border-emerald-800/50 hover:border-emerald-700'
            }`}
          >
            <span className="text-white text-sm">Todos</span>
            <div
              className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                filtrosOrigen.todos ? 'bg-emerald-500' : 'border border-emerald-800'
              }`}
            >
              {filtrosOrigen.todos && <Check className="w-4 h-4 text-white" />}
            </div>
          </button>

          {/* Toros propios */}
          <button
            onClick={() => toggleFiltroOrigen('torosPropios')}
            className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all bg-emerald-500/10 ${
              filtrosOrigen.torosPropios
                ? 'border-emerald-500 '
                : 'border-emerald-800/50 hover:border-emerald-700'
            }`}
          >
            <span className="text-white text-sm">Toros propios</span>
            <div
              className={`w-5 h-5 rounded border transition-colors ${
                filtrosOrigen.torosPropios
                  ? 'border-emerald-500 bg-emerald-500'
                  : 'border-emerald-800'
              }`}
            />
          </button>

          {/* Catálogo */}
          <button
            onClick={() => toggleFiltroOrigen('catalogo')}
            className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all bg-emerald-500/10 ${
              filtrosOrigen.catalogo
                ? 'border-emerald-500 bg-emerald-500/10'
                : 'border-emerald-800/50 hover:border-emerald-700'
            }`}
          >
            <span className="text-white text-sm">Catálogo</span>
            <div
              className={`w-5 h-5 rounded border transition-colors ${
                filtrosOrigen.catalogo ? 'border-emerald-500 bg-emerald-500' : 'border-emerald-800'
              }`}
            />
          </button>

          {/* Favoritos */}
          <button
            onClick={() => toggleFiltroOrigen('favoritos')}
            className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all bg-emerald-500/10 ${
              filtrosOrigen.favoritos
                ? 'border-emerald-500 bg-emerald-500/10'
                : 'border-emerald-800/50 hover:border-emerald-700'
            }`}
          >
            <span className="text-white text-sm">Favoritos</span>
            <div
              className={`w-5 h-5 rounded border transition-colors ${
                filtrosOrigen.favoritos ? 'border-emerald-500 bg-emerald-500' : 'border-emerald-800'
              }`}
            />
          </button>
        </div>
      </div>

      <hr />

      {/* FILTROS PRODUCTIVOS */}
      <div>
        <h3 className="text-sm font-medium mb-3 uppercase">Filtros productivos</h3>
        <div className="space-y-2">
          {/* Para vaquillonas - Toggle Switch */}
          <div className="flex items-center justify-between py-2 bg-emerald-500/10  p-3 rounded-lg">
            <span className="text-white text-sm">Para vaquillonas</span>
            <button
              onClick={() => toggleFiltroProductivo('paraVaquillonas')}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                filtrosProductivos.paraVaquillonas ? 'bg-emerald-500' : 'bg-gray-700'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  filtrosProductivos.paraVaquillonas ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* PELAJE - Select/Dropdown */}
      <div>
        <h3 className="text-gray-400 text-xs font-medium mb-3 uppercase">Pelaje</h3>
        <div className="relative">
          <button
            onClick={() => setSelectPelajeOpen(!selectPelajeOpen)}
            className="w-full flex items-center justify-between p-3 rounded-lg border border-emerald-800/50 hover:border-emerald-700 transition-all bg-[#0a1810]"
          >
            <span className="text-white text-sm">Todos</span>
            <ChevronDown
              className={`w-4 h-4 text-emerald-400 transition-transform ${
                selectPelajeOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {selectPelajeOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-[#0a1810] border border-emerald-800/50 rounded-lg overflow-hidden z-10">
              <button className="w-full p-3 text-left text-white text-sm hover:bg-emerald-500/10 transition-colors">
                Todos
              </button>
              <button className="w-full p-3 text-left text-white text-sm hover:bg-emerald-500/10 transition-colors">
                Colorado
              </button>
              <button className="w-full p-3 text-left text-white text-sm hover:bg-emerald-500/10 transition-colors">
                Negro
              </button>
              <button className="w-full p-3 text-left text-white text-sm hover:bg-emerald-500/10 transition-colors">
                Bayo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
