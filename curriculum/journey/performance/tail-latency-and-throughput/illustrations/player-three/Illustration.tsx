import { Timer } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Sequence } from '../../../../shared/Sequence'
import { simulate } from '../../exercises/schedule'
import './player.css'

const { requests, ready } = simulate('new')
const firstThree = requests.slice(0, 3)
const player = requests[2]!
const deadline = player.ask + 50
const frames = [
  {
    at: player.ask,
    label: '10 ms',
    text: 'Player 3 asks. Two requests are ahead and the leaderboard is busy drawing the top ten.',
  },
  {
    at: deadline,
    label: '60 ms',
    text: 'Player 3 has waited 50 ms. The graphic still needs 20 ms, so even the first request is stuck.',
  },
  {
    at: ready,
    label: '80 ms',
    text: 'The graphic is ready. Player 1 gets the machine and the other requests move up.',
  },
  {
    at: 82,
    label: '82 ms',
    text: 'Player 1 gets a reply. The machine starts looking up player 2’s rank.',
  },
  {
    at: player.start,
    label: '84 ms',
    text: 'Player 2 gets a reply. After 74 ms in the queue, player 3’s lookup begins.',
  },
  {
    at: player.reply,
    label: '86 ms',
    text: 'Player 3 gets a rank. The 2 ms lookup brings the total to 76 ms, 26 ms late.',
  },
]

// A numbered request keeps its identity as it advances from the queue to the screen.
function Ticket({ id }: { id: number }) {
  return (
    <div className="rank-ticket" data-player={id}>
      <svg
        viewBox="0 0 42 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <path d="M7 21v-5a14 14 0 0 1 28 0v5" />
        <path fill="currentColor" d="M5 16h5v9H5zM32 16h5v9h-5z" />
        <path d="M12 15q0-9 9-9t9 9v5a9 9 0 1 1-18 0Z" fill="white" />
        <path
          fill="currentColor"
          d={
            id === 3
              ? 'M12 16q-2-10 8-11l9 1q-4 9-17 10Z'
              : id === 2
                ? 'M12 14q0-10 9-9t9 9l-7-4-3 3-2-2Z'
                : 'M12 13q1-9 10-8t8 9l-8-4Z'
          }
        />
        <path d="M17 17v3m8-3v3m10 5q0 3-11 0" />
      </svg>
      <b>{id}</b>
    </div>
  )
}

export default function Illustration() {
  return (
    <Sequence title="Player 3 on the new leaderboard" frames={frames}>
      {(step) => {
        const { at } = frames[step]!
        const before = frames[Math.max(0, step - 1)]!.at
        const elapsed = (time: number) => (time - player.ask) / player.latency
        return (
          <div className="rank-follow" aria-hidden="true">
            <div className="rank-now">
              <Timer size={21} />
              {at} ms
              <span>
                {at === player.reply
                  ? 'Rank received'
                  : at === player.start
                    ? 'Looking up rank'
                    : 'Player 3 waits'}
              </span>
            </div>
            <div className="rank-lane">
              <div className="rank-line">
                <span>First three requests →</span>
              </div>
              <div className="rank-console">
                {at < ready ? (
                  <div className="rank-broadcast">
                    <b>Top 10</b>
                    <i />
                    <i />
                    <i />
                    <div>
                      <span
                        key={at}
                        style={
                          {
                            width: (at / ready) * 100 + '%',
                            '--from': step === 0 ? 0 : before / at,
                          } as CSSProperties
                        }
                      />
                    </div>
                  </div>
                ) : at === player.reply ? (
                  <div className="rank-delivery">
                    ✓<b>Reply 3</b>
                  </div>
                ) : null}
              </div>
              {firstThree.map(({ id, reply }) => {
                if (at >= reply) return null
                // The monitor is centered at 85%. Each place behind it takes 24% of the lane.
                const place = (time: number) =>
                  85 - 24 * (id - firstThree.filter((r) => r.start <= time).length)
                return (
                  <div
                    className="rank-shift"
                    key={id + '-' + at}
                    style={
                      {
                        left: place(at) + '%',
                        '--from': step === 0 && id === player.id ? '7%' : place(before) + '%',
                      } as CSSProperties
                    }
                  >
                    <Ticket id={id} />
                  </div>
                )
              })}
              <b className="rank-task">
                {at < ready ? 'Drawing' : at === player.reply ? 'Sent' : 'Lookup'}
              </b>
            </div>
            <div className="rank-duration">
              <b>Player 3 · {at - player.ask} ms elapsed</b>
              <div>
                <span
                  key={at}
                  style={
                    {
                      transform: 'scaleX(' + elapsed(at) + ')',
                      '--from': elapsed(before),
                    } as CSSProperties
                  }
                />
                <i style={{ left: elapsed(deadline) * 100 + '%' }} />
              </div>
              <span>Ask · 10 ms</span>
              <strong style={{ left: elapsed(deadline) * 100 + '%' }}>Due · 60 ms</strong>
            </div>
          </div>
        )
      }}
    </Sequence>
  )
}
