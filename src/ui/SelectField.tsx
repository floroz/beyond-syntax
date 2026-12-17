import { Select } from '@base-ui/react/select'
import { Check, ChevronDown } from 'lucide-react'
import './select-field.css'

type SelectFieldProps<Value extends string> = {
  className?: string
  label: string
  options: readonly { value: Value; label: string }[]
  value: Value
  onValueChange: (value: Value) => void
}

export function SelectField<Value extends string>({
  className,
  label,
  options,
  value,
  onValueChange,
}: SelectFieldProps<Value>) {
  return (
    <Select.Root<Value>
      items={options}
      value={value}
      modal={false}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next)
      }}
    >
      <div className={className}>
        <Select.Label>{label}</Select.Label>
        <Select.Trigger className="select-field-trigger">
          <Select.Value />
          <Select.Icon>
            <ChevronDown aria-hidden="true" />
          </Select.Icon>
        </Select.Trigger>
      </div>
      <Select.Portal>
        <Select.Positioner
          className="select-field-positioner"
          align="start"
          alignItemWithTrigger={false}
          sideOffset={6}
          collisionPadding={8}
        >
          <Select.Popup className="select-field-popup">
            <Select.List className="select-field-options">
              {options.map((option) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className="select-field-option"
                >
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator>
                    <Check aria-hidden="true" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
