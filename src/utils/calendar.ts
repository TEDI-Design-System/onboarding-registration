import { OnboardingDate } from '../constants/dates';

const EVENT_TITLE = 'TEDI onboarding';

// 20261126T130000Z
const toIcsDate = (date: Date): string => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

// RFC 5545: backslash, semicolon, comma and newlines are escaped in text values
const escapeText = (value: string): string =>
  value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

// RFC 5545: lines longer than 75 octets are folded, continuation lines start with a space
const foldLine = (line: string): string => {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let current = '';
  let currentBytes = 0;

  for (const char of line) {
    const charBytes = encoder.encode(char).length;
    const limit = parts.length === 0 ? 75 : 74;
    if (currentBytes + charBytes > limit) {
      parts.push(current);
      current = '';
      currentBytes = 0;
    }
    current += char;
    currentBytes += charBytes;
  }
  parts.push(current);

  return parts.join('\r\n ');
};

export const buildIcs = (session: OnboardingDate): string => {
  const description = session.teamsLink
    ? `Liitu Teamsi koosolekuga: ${session.teamsLink}`
    : 'Teamsi koosoleku link saadetakse enne sessiooni.';

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//TEDI//Onboarding//ET',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${session.id}@onboarding.tedi.ee`,
    `DTSTAMP:${toIcsDate(new Date())}`,
    `DTSTART:${toIcsDate(session.start)}`,
    `DTEND:${toIcsDate(session.end)}`,
    `SUMMARY:${escapeText(EVENT_TITLE)}`,
    `DESCRIPTION:${escapeText(description)}`,
    ...(session.teamsLink
      ? [`LOCATION:${escapeText(session.teamsLink)}`, `URL:${session.teamsLink}`]
      : []),
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.map(foldLine).join('\r\n') + '\r\n';
};

export const downloadIcs = (session: OnboardingDate): void => {
  const blob = new Blob([buildIcs(session)], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'tedi-onboarding.ics';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};
