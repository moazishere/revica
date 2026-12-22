import type { Faq } from './types'

export const restoration = {
  path: '/restoration',
  seoTitle: 'AI Assistant for Water, Fire & Sewage Restoration Companies',
  metaDescription:
    'An AI operations assistant for restoration companies: organize emergency requests into job summaries, flag urgent jobs, notify the right team and track follow-ups.',
  h1: ['Every emergency request,', 'organized and followed up.'] as [string, string],
  steps: [
    { title: 'Organize', text: 'Each incoming request becomes a clear job summary, with missing details pointed out.' },
    { title: 'Flag', text: 'Urgent requests are marked using your own procedures, not a generic rulebook.' },
    { title: 'Notify', text: 'The right team members hear about a new request when it comes in.' },
    { title: 'Track', text: 'Acknowledgments, assignments and pending follow-ups stay visible until they are done.' },
    { title: 'Overview', text: 'Managers see what came in, who has it and what is still waiting, in one place.' },
  ],
}

export const restorationFaqs: Faq[] = [
  {
    q: 'Does this replace our dispatchers or office staff?',
    a: 'No. It organizes requests, sends notifications and tracks follow-ups. Your staff decide what happens on each job and talk to the customers.',
  },
  {
    q: 'How does it know what is urgent?',
    a: 'You tell us. We turn your own procedures into rules, for example active water at any hour or sewage inside a home, and test them on past requests with your team before going live.',
  },
  {
    q: 'What happens if the assistant is unsure or misses something?',
    a: 'Anything unclear goes to a person instead of being guessed. We also recommend keeping your current intake process running alongside it until your team trusts the results.',
  },
  {
    q: 'Does it work with our current systems?',
    a: 'That depends on the tools you use and what they allow. We check this first and tell you what can be connected before you commit.',
  },
  {
    q: 'How quickly can we try it?',
    a: 'We start with one workflow and target an initial working version within a few business days, depending on your current systems and integration requirements.',
  },
]
