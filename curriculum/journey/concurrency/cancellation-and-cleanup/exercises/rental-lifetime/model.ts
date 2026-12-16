type Source = 'Piano' | 'Drums'
type Rental = [Source | null, Source | null]

// Each slot represents three bytes. The cancellation request loses to success
// in this trace, so it never changes the driver's last write.
export function record(hold: boolean) {
  const piano: Rental = [null, null]
  const drums: Rental = hold ? [null, null] : piano
  drums.fill('Drums')
  const afterDrums = [...drums]
  piano[0] = 'Piano'
  return {
    drumRental: drums === piano ? 'A' : 'B',
    afterDrums,
    piano,
    track: [...drums],
  }
}
