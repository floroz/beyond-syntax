// One tick is 1/1200 s. The two checkers have equal service times, so checked
// readings reach the writer in send order, including ties.
export function replay(batched: boolean) {
  const checkers = [0, 0]
  const pools = [Array<number>(8).fill(0), Array<number>(8).fill(0)]
  let nextWrite = 0
  const readings = Array.from({ length: 1000 }, (_, index) => {
    const machine = index % 2
    const sent = batched ? Math.floor(index / 20) * 240 : index * 12
    const checked = Math.max(sent, checkers[machine]!) + 20
    checkers[machine] = checked
    const pool = pools[machine]!
    const available = Math.min(...pool)
    const write = Math.max(checked, nextWrite, available)
    nextWrite = write + 10
    const reply = write + 60
    pool[pool.indexOf(available)] = reply
    const deadline = sent + 120
    return { id: index + 1, sent, checked, write, reply, deadline, timely: reply <= deadline }
  })
  return {
    readings,
    timely: readings.filter((r) => r.timely).length,
    pending: readings.filter((r) => r.reply > 12000).length,
    last: readings.at(-1)!.reply,
  }
}
export function milliseconds(ticks: number) {
  const sixths = ticks * 5
  return Math.floor(sixths / 6).toLocaleString('en-US') + ['', '⅙', '⅓', '½', '⅔', '⅚'][sixths % 6]
}
