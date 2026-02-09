import Text from '@/components/atoms/Text'
import Badge from '@/components/atoms/Badge'
import { BullTag } from '@/domain/bull'

interface BullInfoProps {
  name: string
  breed: string
  age: number
  tags: BullTag[]
}

export default function BullInfo(bullInfo: BullInfoProps) {
  return (
    <div className="space-y-2">
      <Text variant="body" weight="bold" color="grey">
        {bullInfo.name}
      </Text>
      <Text variant="body" color="grey">
        {bullInfo.breed} · {bullInfo.age} meses
      </Text>
      <div className="flex flex-wrap gap-2">
        {bullInfo.tags.map((tag, index) => (
          <Badge key={index} variant={tag.variant}>
            {tag.label}
          </Badge>
        ))}
      </div>
    </div>
  )
}
