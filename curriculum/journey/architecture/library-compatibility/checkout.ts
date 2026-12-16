export type Version = '2.26.0' | '2.27.0'
export type Failure = 'oops' | 'lost-reply' | 'lost-request'
export type Handler = 'Requests' | 'JSON'
export type Recovery = 'saved' | 'fresh' | 'hold'
export type Trial = {
  version: Version
  failure: Failure
  first: Handler
  recovery: Recovery
  guaranteed: boolean
}

// The shop sets UTF-8 before decoding. In this example a lost connection
// raises a Requests error without ever reaching the decoder.
export function checkout({ version, failure, first, recovery, guaranteed }: Trial) {
  const matches = {
    JSON: failure === 'oops',
    Requests: failure !== 'oops' || version === '2.27.0',
  }
  const handlers: Handler[] = first === 'Requests' ? ['Requests', 'JSON'] : ['JSON', 'Requests']
  const caught = handlers.find((name) => matches[name])!
  const retry = caught === 'Requests' && recovery !== 'hold'

  const issued: { reference: string; code: string }[] = []
  function purchase(reference: string) {
    const original = guaranteed && issued.find((card) => card.reference === reference)
    if (original) return original.code
    const code = issued.length ? 'B72' : 'A41'
    issued.push({ reference, code })
    return code
  }

  const saved = 'R1'
  const firstCode = failure === 'lost-request' ? undefined : purchase(saved)
  const repeat = retry ? (recovery === 'fresh' ? 'R2' : saved) : undefined
  const shown = repeat ? purchase(repeat) : undefined
  return {
    handlers,
    matches,
    caught,
    saved,
    firstCode,
    repeat,
    shown,
    issued,
    total: issued.length * 25,
  }
}
