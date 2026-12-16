import { Sequence } from '../../../../shared/Sequence'
import { Raincoat } from '../../Raincoat'
import './transit.css'

const frames = [
  {
    label: '09:01:58',
    text: 'A shopper misses the cache. The main database sends £80 at revision 41. The reply stalls on the way back.',
  },
  {
    label: '09:02:00',
    text: 'The database commits £60 at revision 42. The cache confirms the clear. You see Saved while the £80 reply is still travelling.',
  },
  {
    label: '09:02:01',
    text: 'The old reply reaches the service. It fills the empty cache with £80 at revision 41.',
  },
  {
    label: '09:02:02',
    text: 'Your link gets a cache hit. The editor sees £80, even though the main database still holds £60.',
  },
]

function PriceTag({ sale = false }: { sale?: boolean }) {
  return <span className="coat-tag">{sale ? '£60 · Rev 42' : '£80 · Rev 41'}</span>
}

export default function Illustration() {
  return (
    <Sequence title="The clear misses a reply in flight" frames={frames}>
      {(step) => (
        <div className="coat-transit" aria-hidden="true">
          <div className="coat-stop">
            <strong>Main database</strong>
            <PriceTag sale={step > 0} />
          </div>
          <div className="coat-wire">
            <span>Shopper’s reply</span>
            <div className="coat-road">
              {step < 2 && <PriceTag />}
              {step === 2 && (
                <div className="coat-drop">
                  <PriceTag />
                </div>
              )}
            </div>
          </div>
          <div className="coat-stop">
            <strong>Cache</strong>
            {step < 2 ? (
              <span>{step ? 'Cleared · empty' : 'Empty'}</span>
            ) : (
              <div className={step === 2 ? 'coat-arrive' : ''}>
                <PriceTag />
              </div>
            )}
          </div>
          <div className="coat-wire coat-request">
            <span>{step === 3 ? 'Cache hit' : 'Editor’s link'}</span>
            <div className="coat-road">
              {step === 3 && (
                <div className="coat-drop">
                  <PriceTag />
                </div>
              )}
            </div>
          </div>
          <div className="coat-browser">
            <div className="coat-chrome">
              <i />
              <i />
              <i /> Product page
            </div>
            <div>
              <Raincoat />
            </div>
            <div>
              <strong>Yellow raincoat</strong>
              {step === 3 ? (
                <div className="coat-arrive">
                  <PriceTag />
                </div>
              ) : (
                <span>Not opened yet</span>
              )}
            </div>
          </div>
        </div>
      )}
    </Sequence>
  )
}
