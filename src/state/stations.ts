export const stationIds = ['rishi', 'vaya', 'docsentry', 'office-hours', 'delulu', 'dineo', 'direct-dine'] as const;
export type StationId = typeof stationIds[number];
export type Style = 'Restaurant' | 'Clinic' | 'Shop';
export type Result = { message: string; logLine: string };

export function splitMessage(message: string): [string, string, string] {
  const words = message.match(/\S+/g) ?? [];
  if (words.length < 3) return [message, message, message];
  const first = Math.ceil(words.length / 3);
  const second = Math.ceil((words.length - first) / 2);
  return [
    words.slice(0, first).join(' '),
    words.slice(first, first + second).join(' '),
    words.slice(first + second).join(' '),
  ];
}

export function runRishi(message: string): Result {
  return { message, logLine: 'RISHI: your message was split between three agents' };
}

export function runVaya(message: string, allow = false): Result {
  return allow
    ? { message: message + '!', logLine: 'VAYA: you allowed the change' }
    : { message, logLine: 'VAYA: you refused the change' };
}

export function runDocSentry(message: string, edited = message, documented = message): Result {
  const count = wordDrift(documented, edited).count;
  return {
    message: edited,
    logLine: count === 0 ? 'DocSentry: docs match' : `DocSentry: ${count} ${count === 1 ? 'word has' : 'words have'} drifted`,
  };
}

export function wordDrift(documented: string, current: string): { count: number; changed: number[] } {
  const before = documented.match(/\S+/g) ?? [];
  const after = current.match(/\S+/g) ?? [];
  const lengths = Array.from({ length: before.length + 1 }, () => Array<number>(after.length + 1).fill(0));
  for (let i = before.length - 1; i >= 0; i--) {
    for (let j = after.length - 1; j >= 0; j--) {
      lengths[i][j] = before[i] === after[j]
        ? 1 + lengths[i + 1][j + 1]
        : Math.max(lengths[i + 1][j], lengths[i][j + 1]);
    }
  }
  const matched = new Set<number>();
  let i = 0;
  let j = 0;
  while (i < before.length && j < after.length) {
    if (before[i] === after[j]) { matched.add(i); i++; j++; }
    else if (lengths[i + 1][j] >= lengths[i][j + 1]) i++;
    else j++;
  }
  const changed = before.flatMap((_, index) => matched.has(index) ? [] : [index]);
  return { count: Math.max(before.length - matched.size, after.length - matched.size), changed };
}

export function teachingReply(message: string): string {
  const words = message.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) ?? [];
  return words.reduce((longest, word) => word.length > longest.length ? word : longest, '');
}

export function runOfficeHours(message: string): Result {
  const word = teachingReply(message);
  return { message, logLine: word ? `Office Hours: Prof. Mug asked about ‘${word}’` : 'Office Hours: there was no word to discuss' };
}

export function runDelulu(message: string): Result {
  return { message, logLine: 'Delulu: your message was delivered and read' };
}

export function pickupToken(message: string): string {
  let value = 0;
  for (const character of message) value = (value * 31 + character.codePointAt(0)!) % 90;
  return String(10 + value);
}

export function runDineo(message: string): Result {
  return { message, logLine: `Dineo Campus: pickup token ${pickupToken(message)} is ready in a few minutes` };
}

export function runDirectDine(message: string, style: Style = 'Restaurant'): Result {
  return { message, logLine: `Direct Dine: your message was laid out as a ${style.toLowerCase()} headline` };
}
