// Content configuration for TEDI Onboarding
// This file centralizes all content that needs regular updates

// Onboarding dates
// Date and start/end time in Estonian time. The form shows each session as
// "21. oktoober 2026 kell 13:00–14:15".
// Sessions that have started are hidden; when none are left, the form shows
// a notice instead and people can still register.
// teamsLink (optional) is the session's Teams meeting link. It is saved to the
// sheet and added to the calendar event people can download after registering.
export const ONBOARDING_DATES = [
  { date: '2026-10-21', start: '13:00', end: '14:15', teamsLink: '' },
  { date: '2026-11-26', start: '15:00', end: '16:15', teamsLink: '' },
  { date: '2026-12-12', start: '15:00', end: '16:15', teamsLink: 'https://teams.microsoft.com/meet/394791921103862?p=wX8zDZKVvJ6QaDbydM' },
];

// TEDI related links
// Update these links as needed
export const TEDI_LINKS = [
  {
    url: 'https://tedi.ee',
    label: 'TEDI avalehekülg'
  },
  {
    url: 'https://storybook.tedi.ee',
    label: 'TEDI Storybook'
  },
  {
    url: 'https://github.com/TEDI-Design-System',
    label: 'TEDI GitHub'
  },
  {
    url: 'https://www.figma.com/design/jWiRIXhHRxwVdMSimKX2FF/TEDI-READY-2.30.43?m=auto&node-id=1-1578&t=b1XRxrZpLBGs5Emf-1',
    label: 'TEDI Figma'
  }
];
