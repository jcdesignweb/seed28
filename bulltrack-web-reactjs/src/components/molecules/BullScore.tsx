import Text from '@/components/atoms/Text'
import ProgressBar from '@/components/atoms/ProgressBar'

interface BullScoreProps {
  score: number
  description: string
}

export default function BullScore({ score, description }: BullScoreProps) {
  return (
    <div className="space-y-2">
      <ProgressBar value={score} max={100} label="BULL SCORE" showValue={true} color="green" />
      <Text variant="body" color="grey">
        {description}
      </Text>
    </div>
  )
}
