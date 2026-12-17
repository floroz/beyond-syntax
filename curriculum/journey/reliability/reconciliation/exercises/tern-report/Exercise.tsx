import { Button } from '#ui/Button'
import { Checkbox } from '#ui/Checkbox'
import { Alert } from '#ui/Alert'
import { SelectField } from '#ui/SelectField'
import { useState } from 'react'
import './report.css'

export default function Exercise() {
  const [replace, setReplace] = useState(false)
  const [tern, setTern] = useState('unknown')
  const [wren, setWren] = useState(false)
  const issued = Number(tern === 'issued') + Number(wren)
  const confirmed = issued + Number(replace)
  const pending = tern === 'unknown'
  const owed = !pending && !issued

  return (
    <>
      <SelectField
        className="tern-trace"
        label="Partner’s finding for Tern"
        value={tern}
        onValueChange={setTern}
        options={[
          { value: 'unknown', label: 'No match yet' },
          { value: 'failed', label: 'Failed permanently' },
          { value: 'issued', label: 'Issued all 34' },
        ]}
      />
      <label className="tern-replacement">
        <Checkbox checked={wren} onCheckedChange={setWren} />
        Wren issued €40 to each of the same 34 people
      </label>
      <div className="exercise-controls" role="group" aria-label="Travel lead’s action">
        <Button variant="outline" aria-pressed={!replace} onClick={() => setReplace(false)}>
          Hold new sends
        </Button>
        <Button variant="outline" aria-pressed={replace} onClick={() => setReplace(true)}>
          Issue under a fresh ID
        </Button>
      </div>
      <div className="tern-report">
        <strong>F12 · Tern’s 34 passengers</strong>
        <div className="tern-places" aria-hidden="true">
          {Array.from({ length: 34 }, (_, index) => (
            <span key={index}>
              {Array.from({ length: confirmed }, (_, i) => (
                <i key={i} />
              ))}
              {pending && <b>?</b>}
              {owed && !replace && '–'}
            </span>
          ))}
        </div>
        <span>
          {confirmed * 34} vouchers confirmed{pending && ' · 34 uncertain'}
        </span>
      </div>
      <Alert role="status">
        {replace ? (
          <>
            <strong>34 more issued under a fresh ID.</strong>{' '}
            {owed
              ? 'Each passenger now has one voucher. Verify the list before closing.'
              : issued === 2
                ? 'Each passenger now has three vouchers. Resolve 68 extras.'
                : issued === 1
                  ? 'Each passenger now has two vouchers.' +
                    (pending ? ' Tern could still add a third.' : ' Resolve the 34 duplicates.')
                  : 'Each passenger has one now, but Tern could still add 34 duplicates.'}
          </>
        ) : (
          <>
            <strong>{owed ? 34 : 0} safe to issue under a fresh ID.</strong>{' '}
            {pending
              ? wren
                ? 'Wren covered all 34. Tern could still issue 34 duplicates. Ask the partner to stop Tern and confirm its final state.'
                : 'Tern could still issue all 34. Keep those names open and follow up with the partner.'
              : owed
                ? 'Tern can never issue and nobody replaced it. Have the travel lead send one new batch and verify all 34 names.'
                : issued === 2
                  ? 'Each passenger got two vouchers. Ask the partner to resolve the 34 duplicates and verify one valid voucher per person.'
                  : `${wren ? 'Wren' : 'Tern'} covered all 34 exactly once. With Gull’s 18, all 52 are accounted for.`}
          </>
        )}
      </Alert>
    </>
  )
}
