'use client'

import { useState } from 'react'
import FilterGroup from '@/components/molecules/FilterGroup'
import CheckboxGroup from '@/components/molecules/CheckboxGroup'
import ToggleGroup from '@/components/molecules/ToggleGroup'
import Select from '@/components/atoms/Select'
import Text from '../atoms/Text'
import { useBulls } from '@/hooks/useBulls'
import { PelajeFilter } from '@/types/bulls.types'

type FiltroOrigenKey = 'todos' | 'torosPropios' | 'catalogo' | 'favoritos'
type FiltroProductivoKey = 'paraVaquillonas' | 'facilidadParto'

export default function DashboardFilters() {
  const { filters, setFilters } = useBulls()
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

  const order = filters.sortByBullScore ?? 'asc'
  const pelaje = filters.pelaje ?? 'todos'

  const handleOrderChange = (value: string) => {
    setFilters({
      sortByBullScore: value as 'asc' | 'desc',
      page: 1,
    })
  }

  const handlePelajeChange = (value: string) => {
    const pelajeValue = value as PelajeFilter & 'todos'

    setFilters({
      pelaje: pelajeValue === 'todos' ? undefined : pelajeValue,
      page: 1,
    })
  }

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

  const origenOptions: Array<{
    key: FiltroOrigenKey
    label: string
    checked: boolean
  }> = [
    { key: 'todos', label: 'Todos', checked: filtrosOrigen.todos },
    { key: 'torosPropios', label: 'Toros propios', checked: filtrosOrigen.torosPropios },
    { key: 'catalogo', label: 'Catálogo', checked: filtrosOrigen.catalogo },
    { key: 'favoritos', label: 'Favoritos', checked: filtrosOrigen.favoritos },
  ]

  const productivosOptions: Array<{
    key: FiltroProductivoKey
    label: string
    checked: boolean
  }> = [
    {
      key: 'paraVaquillonas',
      label: 'Para vaquillonas',
      checked: filtrosProductivos.paraVaquillonas,
    },
    {
      key: 'facilidadParto',
      label: 'Facilidad de parto',
      checked: filtrosProductivos.facilidadParto,
    },
  ]

  const pelajeOptions = [
    { value: 'todos', label: 'Todos' },
    { value: 'colorado', label: 'Colorado' },
    { value: 'negro', label: 'Negro' },
  ]

  const orderOptions = [
    { value: 'desc', label: 'Score mejor a peor' },
    { value: 'asc', label: 'Score peor a mejor' },
  ]

  return (
    <div className="w-61 space-y-6 mt-[20px]">
      <FilterGroup title="FILTROS ACTIVOS" variant="primary">
        <div className="pb-[12px] pt-[18px]">
          <Text>Origen</Text>
        </div>

        <CheckboxGroup options={origenOptions} onChange={toggleFiltroOrigen} showCheckIcon={true} />
      </FilterGroup>

      <hr className="border-neutral-500" />
      <FilterGroup title="FILTROS PRODUCTIVOS" variant="primary">
        <ToggleGroup options={productivosOptions} onChange={toggleFiltroProductivo} />
      </FilterGroup>

      <FilterGroup title="Pelaje" variant="secondary">
        <Select options={pelajeOptions} value={pelaje} onChange={handlePelajeChange} />
      </FilterGroup>

      <FilterGroup title="ORDENAMIENTO" variant="secondary">
        <Select options={orderOptions} value={order} onChange={handleOrderChange} />
      </FilterGroup>
    </div>
  )
}
