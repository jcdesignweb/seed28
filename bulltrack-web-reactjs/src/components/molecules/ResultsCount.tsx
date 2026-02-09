import Text from '@/components/atoms/Text'

interface ResultsCountProps {
  count: number
}

export default function ResultsCount({ count }: ResultsCountProps) {
  const resultsLabel = count > 1 ? 'resultados' : 'resultado'
  return (
    <div className="flex items-center gap-2">
      <Text variant="h4" weight="bold" color="grey">
        {count}
      </Text>
      <Text variant="body" color="grey">
        {resultsLabel}
      </Text>
    </div>
  )
}
