export type Design = 'hours' | 'minimum' | 'check'
export type Request = 'raise' | 'order' | 'reason'
export type File = 'timecard' | 'form' | 'importer'

// Each request starts from the same policy and uses one revealing pair of shifts.
const examples = {
  raise: { gap: 17, after: true },
  order: { gap: 10, after: false },
  reason: { gap: 10, after: true },
}

function run(design: Design, request: Request, omitted: readonly File[]) {
  const { gap, after } = examples[request]
  const minimum = (file: File) => (request === 'raise' && !omitted.includes(file) ? 20 : 15)
  const ask = request === 'reason' && !omitted.includes('form')

  function check(file: File) {
    const both = request === 'order' && !omitted.includes(file)
    const limit = minimum(design === 'hours' ? file : 'timecard')
    const threshold = design === 'minimum' ? 'MIN' : limit
    return {
      code: `${both ? '' : 'after && '}gap < ${threshold}`,
      short: (both || after) && gap < limit,
    }
  }

  const shared = check('timecard')
  const form = design === 'check' ? shared : check('form')
  const importer = design === 'check' ? shared : check('importer')

  function callerCode(rule: string, action: string) {
    if (request === 'reason') return `if (short) ${action}()`
    return design === 'check' ? 'checkBreaks(id, shift)' : rule
  }

  const code = {
    timecard: {
      hours: 'return savedHours',
      minimum: `export const MIN = ${minimum('timecard')}`,
      check: shared.code,
    }[design],
    form: callerCode(form.code, ask ? 'askWhy' : 'warn'),
    importer: callerCode(importer.code, 'report'),
  }

  return {
    code,
    form: !form.short ? 'All clear' : ask ? 'Asks for a reason' : 'Shows warning',
    importer: importer.short ? 'Reports short break' : 'No warning',
  }
}

const files: File[] = ['timecard', 'form', 'importer']

export function compare(design: Design, request: Request, omitted: readonly File[] = []) {
  const before = run(design, request, files)
  const proposed = run(design, request, [])
  const current = run(design, request, omitted)

  return {
    ...examples[request],
    form: current.form,
    importer: current.importer,
    files: files.map((name) => ({
      name,
      before: before.code[name],
      code: current.code[name],
      needsEdit: before.code[name] !== proposed.code[name],
      edited: before.code[name] !== current.code[name],
    })),
  }
}
