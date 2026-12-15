import type { Id, Section } from './model'

export const sections: Record<
  Section,
  { title: string; summary: string; recap: string; lessons: Id[]; credits: string[][] }
> = {
  '01': {
    title: 'Problem framing',
    summary: 'Find the constraint behind a request before you start building.',
    lessons: ['01.01', '01.03'],
    recap:
      'Start with the event that matters to someone. A payment must reach the bank in time. A case must leave the queue. Then ask which part of the timeline your change can actually move.',
    credits: [
      [
        'Government Digital Service',
        'How the discovery phase works',
        'GOV.UK Service Manual',
        'https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works',
      ],
      [
        'Karl Wiegers & Joy Beatty',
        'Software Requirements',
        '3rd edition · chapter 6 sample, p. 41',
        'https://ptgmedia.pearsoncmg.com/images/9780735679665/samplepages/9780735679665.pdf#page=41',
      ],
      [
        'Donella Meadows',
        'Thinking in Systems',
        '“Bathtubs 101” · draft excerpt, p. 5',
        'https://donellameadows.org/wp-content/userfiles/bathtubs101.pdf#page=5',
      ],
    ],
  },
  '05': {
    title: 'Architecture and distributed systems',
    summary: 'Trace the costs of keeping a promise across several machines.',
    lessons: ['05.08', '05.11'],
    recap:
      'A local choice reaches other machines. A read can move load to the writer. A retry can multiply work downstream. Name the guarantee, who gets it, and which component pays for it when the system slows down.',
    credits: [
      [
        'PostgreSQL Global Development Group',
        'Log-Shipping Standby Servers',
        'PostgreSQL documentation · streaming replication',
        'https://www.postgresql.org/docs/current/warm-standby.html',
      ],
      [
        'Microsoft',
        'Consistency levels in Azure Cosmos DB',
        'Session consistency',
        'https://learn.microsoft.com/en-us/azure/cosmos-db/consistency-levels#session-consistency',
      ],
      [
        'Jepsen',
        'Linearizability',
        'Consistency models',
        'https://jepsen.io/consistency/models/linearizable',
      ],
      [
        'Marc Brooker',
        'Timeouts, retries, and backoff with jitter',
        'Amazon Builders’ Library',
        'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/',
      ],
      [
        'Google Site Reliability Engineering',
        'Addressing Cascading Failures',
        'Site Reliability Engineering · chapter 22',
        'https://sre.google/sre-book/addressing-cascading-failures/',
      ],
    ],
  },
}
export const lessons: Record<Id, { title: string; question: string; section: Section }> = {
  '01.01': {
    title: 'Requirements elicitation',
    question: 'Would more frequent imports prevent late payments?',
    section: '01',
  },
  '01.03': {
    title: 'Stocks and flows',
    question: 'Will clearing the backlog once fix the delay?',
    section: '01',
  },
  '05.08': {
    title: 'Replication lag',
    question: 'You saved a new address. Why did the old one come back?',
    section: '05',
  },
  '05.11': {
    title: 'Retry amplification',
    question: 'Why did a brief slowdown turn into an outage?',
    section: '05',
  },
}
// Routes and progress use stable curriculum IDs. Readers count lessons within a discipline.
export const lessonNumber = (id: Id) => Number(id.split('.')[1])
export const lessonTitle = (id: Id) => `Lesson ${lessonNumber(id)} · ${lessons[id].title}`

export const future = [
  ['02', 'Computational thinking'],
  ['03', 'Software design'],
  ['04', 'Correctness and verification'],
  ['06', 'Production engineering'],
  ['07', 'Engineering organizations'],
]
