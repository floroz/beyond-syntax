import type { Id, Section } from './model'

export const sections: Record<
  Section,
  { title: string; summary: string; recap: string; lessons: Id[]; credits: string[][] }
> = {
  '01': {
    title: 'Problem framing',
    summary:
      'Someone asks for a faster system. Would it actually solve their problem? Find out which part of the process you need to change.',
    lessons: ['01.01', '01.03'],
    recap:
      'Before changing a process, pin down the outcome you need. Can a faster payroll import save a late payment? Will clearing a queue once keep it from growing again?',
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
    summary:
      'Why can a successful save look like it failed? See how to keep data up to date without overloading the machines that store it.',
    lessons: ['05.08', '05.11'],
    recap:
      'A read can shift work to the primary database. A retry can multiply requests downstream. Trace what each decision costs and who needs the guarantee it provides.',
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
// Estimated minutes for one reading and the suggested experiments in this prototype.
export const lessons: Record<
  Id,
  { title: string; question: string; section: Section; minutes: number }
> = {
  '01.01': {
    title: 'Requirements elicitation',
    minutes: 5,
    question: 'Would more frequent imports prevent late payments?',
    section: '01',
  },
  '01.03': {
    title: 'Stocks and flows',
    minutes: 4,
    question: 'Will clearing the backlog once fix the delay?',
    section: '01',
  },
  '05.08': {
    title: 'Replication lag',
    minutes: 7,
    question: 'You saved a new address. Why did the old one come back?',
    section: '05',
  },
  '05.11': {
    title: 'Retry amplification',
    minutes: 5,
    question: 'Why did a brief slowdown turn into an outage?',
    section: '05',
  },
}
// Routes use stable curriculum IDs. Readers count lessons within a discipline.
export const lessonNumber = (id: Id) => Number(id.split('.')[1])
export const lessonTitle = (id: Id) => `Lesson ${lessonNumber(id)} · ${lessons[id].title}`

export const homeTitle = [
  'Learn the software',
  'engineering principles',
  'that matter in the age of AI',
] as const

export const disciplineMinutes = (id: Section) =>
  sections[id].lessons.reduce((total, lesson) => total + lessons[lesson].minutes, 0)

// Keep planned subjects in the reading order.
const curriculum = [
  {
    id: '01',
    ...sections['01'],
    aim: 'If you clear a backlog today, why might the queue be even longer next month?',
  },
  {
    id: '02',
    title: 'Computational thinking',
    aim: 'Choose data structures and algorithms that fit the work your program needs to do.',
  },
  {
    id: '03',
    title: 'Software design',
    aim: 'Organize code so a change in one part of a system stays local.',
  },
  {
    id: '04',
    title: 'Correctness and verification',
    aim: 'Decide what to test and what evidence would reveal a defect.',
  },
  {
    id: '05',
    ...sections['05'],
    aim: 'How can retrying a failed request turn a brief slowdown into an outage?',
  },
  {
    id: '06',
    title: 'Production engineering',
    aim: 'Recognize when a release is going wrong and decide how to recover.',
  },
  {
    id: '07',
    title: 'Engineering organizations',
    aim: 'Understand how team structure and ownership shape the software people build.',
  },
] as const

export const published = curriculum.filter((item) => 'lessons' in item)
export const planned = curriculum.filter((item) => !('lessons' in item))
