import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select'
import { Check, ChevronDown } from 'lucide-react'
import './select-field.css'

type SelectFieldProps<Value extends string | number> = {
  className?: string
  options: readonly { value: Value; label: string }[]
  value: Value
  onValueChange: (value: Value) => void
} & ({ label: string; 'aria-label'?: never } | { label?: never; 'aria-label': string })

export function SelectField<Value extends string | number>({
  className,
  label,
  'aria-label': accessibleName,
  options,
  value,
  onValueChange,
}: SelectFieldProps<Value>) {
  const trigger = (
    <SelectTrigger className="select-field-trigger" aria-label={accessibleName}>
      <SelectValue />
      <ChevronDown aria-hidden="true" />
    </SelectTrigger>
  )
  return (
    <Select<Value>
      items={[...options]}
      value={value}
      modal={false}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next)
      }}
    >
      {label ? (
        <div className={className}>
          <SelectLabel>{label}</SelectLabel>
          {trigger}
        </div>
      ) : (
        trigger
      )}
      <SelectContent
        className="select-field-popup"
        align="start"
        alignItemWithTrigger={false}
        sideOffset={6}
        collisionPadding={8}
      >
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value} className="select-field-option">
            <SelectItemText>{option.label}</SelectItemText>
            <SelectItemIndicator>
              <Check aria-hidden="true" />
            </SelectItemIndicator>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
