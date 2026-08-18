export type Feature = {
  title: string
  description: string
  icon: string
}

export const features: Feature[] = [
  {
    title: 'Ship in minutes',
    description:
      'Opinionated defaults and instant preview environments get your team from idea to production without the yak-shaving.',
    icon: 'M13 2 3 14h7l-1 8 10-12h-7l1-8Z',
  },
  {
    title: 'Reliable by design',
    description:
      'Built-in observability, automatic rollbacks, and health checks keep every deploy calm and predictable.',
    icon: 'M12 2 4 6v6c0 5 3.4 7.7 8 10 4.6-2.3 8-5 8-10V6l-8-4Zm-1 13-3-3 1.4-1.4L11 12.2l4.6-4.6L17 9l-6 6Z',
  },
  {
    title: 'Scales with you',
    description:
      'From a weekend prototype to millions of requests, the platform grows without a re-architecture.',
    icon: 'M4 20V10h4v10H4Zm6 0V4h4v16h-4Zm6 0v-6h4v6h-4Z',
  },
  {
    title: 'Secure foundations',
    description:
      'SSO, granular roles, and encrypted secrets are on by default so security is never an afterthought.',
    icon: 'M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm-3 8V7a3 3 0 1 1 6 0v3H9Z',
  },
]

export type Stat = {
  label: string
  value: string
}

export const stats: Stat[] = [
  { label: 'Deploys per day', value: '18k+' },
  { label: 'Uptime SLA', value: '99.99%' },
  { label: 'Teams onboard', value: '2,400' },
  { label: 'Median deploy', value: '42s' },
]
