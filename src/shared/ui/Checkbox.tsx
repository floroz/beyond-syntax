import { Checkbox as SdkCheckbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Check } from 'lucide-react'
import './checkbox.css'

type CheckboxProps = {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

export function Checkbox({ checked, onCheckedChange }: CheckboxProps) {
  return (
    <SdkCheckbox
      className="ui-checkbox"
      checked={checked}
      onCheckedChange={(next) => onCheckedChange(next === true)}
    >
      <CheckboxIndicator>
        <Check aria-hidden="true" />
      </CheckboxIndicator>
    </SdkCheckbox>
  )
}
