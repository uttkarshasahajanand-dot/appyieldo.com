import { Search, Share2, Coins, Megaphone, Eye, Target, ShieldCheck } from 'lucide-react'

export const hero = {
  eyebrow: 'App growth, acquisition and monetisation',
  before: 'Grow your app. Grow what it ',
  accent: 'earns.',
  text:
    'AppYieldo helps app and mobile businesses find the right users, keep them coming back and earn from them fairly, through four connected services reported in plain language.',
  chips: [
    { icon: ShieldCheck, text: 'Platform policies respected' },
    { icon: Eye, text: 'Plain-language reporting' },
    { icon: Target, text: 'Free growth audit available' },
  ],
}

export const intro = {
  eyebrow: 'Who we are',
  lines: [
    { t: 'Good apps deserve to be ' },
    { t: 'found', mark: 'rose' },
    { t: ', ' },
    { t: 'loved', mark: 'lemon' },
    { t: ' and paid for ' },
    { t: 'fairly.', mark: 'rose' },
  ],
  text:
    'Small teams often know product and design better than they know marketing. AppYieldo is the practical partner for the second half of the job: bringing in the right users, helping them stay, and building income that does not feel like a trap.',
  link: { to: '/about', label: 'More about us' },
  caption: 'Installs, retention and revenue, planned as one job.',
}

export const servicesIntro = {
  eyebrow: 'Services',
  text: 'Four connected services cover the whole journey of a mobile business. Hover, tap or tab through them, then open the one you need.',
}

export const aboutHome = {
  eyebrow: 'About AppYieldo',
  heading: 'A growth partner with small promises and honest reports.',
  text: [
    'We exist because good apps are often built by small teams who know product and design, but not how to find users or earn from them.',
    'We keep our promises small and our reports honest. If something is not working, you hear it from us first.',
  ],
}

export const whyHome = {
  eyebrow: 'Why choose us',
  heading: 'Built around apps, not around buzzwords.',
  text: 'We focus on one kind of client, app and mobile businesses, and treat installs, retention and revenue as one connected job.',
}

export const processIntro = {
  eyebrow: 'Growth process',
  heading: 'From install to income, in four steps.',
  text: 'A clear, repeatable approach that starts small, measures carefully and only scales what the data supports.',
}

export const strategyIntro = {
  eyebrow: 'App growth strategy',
  heading: 'One app journey, four places to improve it.',
  text: 'Pick a stage to see what we work on and how it shows up on a phone screen. All screens are illustrative samples.',
}

export const strategyTabs = [
  {
    id: 'acquire',
    label: 'Acquire',
    title: 'Be easy to find, and worth the tap',
    text: 'Search ads, social campaigns and a store page that explains itself help the right people discover and download your app.',
    points: ['Search and social campaigns with tested creative', 'A store listing that matches what people searched for', 'Tracking that connects a click to an install'],
    service: { to: '/service/search-arbitrage', label: 'Search Arbitrage' },
  },
  {
    id: 'activate',
    label: 'Activate',
    title: 'Give new users value in the first minute',
    text: 'Onboarding, first messages and early content decide whether an install becomes a regular user.',
    points: ['Short onboarding with one clear first win', 'Welcome messages that are useful, not noisy', 'A funnel view from install to first key action'],
    service: { to: '/service/digitalmarketing', label: 'Digital Marketing' },
  },
  {
    id: 'monetise',
    label: 'Monetise',
    title: 'Earn in ways your users will not mind',
    text: 'We plan the mix of ads, subscriptions and partner offers, then test one change at a time so you can see what helps.',
    points: ['Ad placements that respect the experience', 'Paywall and free-trial design and testing', 'Revenue reporting split by source'],
    service: { to: '/service/monetisation', label: 'Monetisation Solutions' },
  },
  {
    id: 'retain',
    label: 'Retain',
    title: 'Give people a reason to come back',
    text: 'Email, push and in-app messages keep an app part of someone’s routine, without nagging them.',
    points: ['Lifecycle journeys for new and returning users', 'Streaks, reminders and timely content', 'Regular reading of what keeps people around'],
    service: { to: '/service/digitalmarketing', label: 'Digital Marketing' },
  },
]

export const industriesIntro = {
  eyebrow: 'Industries',
  heading: 'Made for many kinds of apps.',
  text: 'Different categories earn in different ways. We adapt the plan to your audience and your product.',
}

export const faqIntro = {
  eyebrow: 'FAQ',
  heading: 'Questions app owners ask first.',
  text: 'Short, straight answers. If yours is missing, write to us and we will reply by email.',
}

export const closing = {
  eyebrow: 'Start here',
  heading: 'Start with a free look at your app.',
  sub: 'Request a free growth audit and a tailored quote. We will reply by email to arrange a short call. No obligation.',
}

export const serviceIcons = { 'search-arbitrage': Search, 'social-media-marketing': Share2, monetisation: Coins, digitalmarketing: Megaphone }

export const servicesPage = {
  eyebrow: 'Four connected services',
  text: 'Growth and monetisation services for app and mobile businesses, from the first search click or install to the last subscription renewal.',
}

export const stagesIntro = {
  eyebrow: 'Where to start',
  heading: 'Where is your app today?',
  text: 'The right first step depends on your stage. Here is how we usually think about it.',
}

export const stageImages = [
  'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
]

export const aboutPage = {
  eyebrow: 'About us',
  text: 'A growth and monetisation partner for app and mobile businesses.',
  facts: [
    { label: 'Core services', value: 'Four' },
    { label: 'Client focus', value: 'Apps' },
    { label: 'Reporting', value: 'Plain' },
    { label: 'First step', value: 'Free audit' },
  ],
  mission: {
    title: 'Our mission',
    text: 'To help app builders find the right users and earn from them fairly, without jargon, inflated promises or tricks that harm the people using the product.',
  },
  vision: {
    title: 'Our approach',
    text: 'Start small, measure honestly and keep what works. We would rather build steady growth you can repeat than a short spike you cannot explain.',
  },
}

export const contactPage = {
  eyebrow: 'Contact',
  text: 'Questions, ideas or a growth problem to talk through? Write to us and we will reply during our working hours.',
}
