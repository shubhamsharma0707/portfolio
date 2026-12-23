import {
  stationIds, runRishi, runVaya, runDocSentry, runOfficeHours, runDelulu, runDineo, runDirectDine,
  type StationId, type Style, type Result,
} from './stations.ts';

export const defaultMessage = 'Build something with me';

export type StationRun =
  | { station: 'rishi' }
  | { station: 'vaya'; allow: boolean }
  | { station: 'docsentry'; edited?: string }
  | { station: 'office-hours' }
  | { station: 'delulu' }
  | { station: 'dineo' }
  | { station: 'direct-dine'; style: Style };

export type StationResult = Result & { station: StationId; input: string };
export type MessageState = {
  original: string;
  current: string;
  documented: string;
  documentInput: string | null;
  log: StationResult[];
  runs: StationRun[];
};

export type MessageAction =
  | { type: 'reset'; message: string }
  | { type: 'visit'; station: StationId }
  | { type: 'run'; run: StationRun }
  | { type: 'update-docs' };

function defaultRun(station: StationId): StationRun {
  switch (station) {
    case 'vaya': return { station, allow: false };
    case 'direct-dine': return { station, style: 'Restaurant' };
    default: return { station };
  }
}

export function createMessageState(message = ''): MessageState {
  const original = message.slice(0, 80).replace(/[\r\n]/g, ' ').trim() || defaultMessage;
  return { original, current: original, documented: original, documentInput: null, log: [], runs: [] };
}

function rebuild(state: MessageState, runs: StationRun[]): MessageState {
  let current = state.original;
  let documented = state.documented;
  let documentInput = state.documentInput;
  const log: StationResult[] = [];
  const updatedRuns: StationRun[] = [];
  for (const run of [...runs].sort((a, b) => stationIds.indexOf(a.station) - stationIds.indexOf(b.station))) {
    const input = current;
    let result: Result;
    let savedRun = run;
    switch (run.station) {
      case 'rishi': result = runRishi(input); break;
      case 'vaya': result = runVaya(input, run.allow); break;
      case 'docsentry':
        if (documentInput !== input) {
          documented = input;
          documentInput = input;
          if (state.documentInput !== null) savedRun = { station: 'docsentry' };
        }
        result = runDocSentry(input, savedRun.station === 'docsentry' ? savedRun.edited ?? input : input, documented);
        break;
      case 'office-hours': result = runOfficeHours(input); break;
      case 'delulu': result = runDelulu(input); break;
      case 'dineo': result = runDineo(input); break;
      case 'direct-dine': result = runDirectDine(input, run.style); break;
    }
    current = result.message;
    log.push({ station: run.station, input, ...result });
    updatedRuns.push(savedRun);
  }
  return { ...state, current, documented, documentInput, log, runs: updatedRuns };
}

export function messageReducer(state: MessageState, action: MessageAction): MessageState {
  if (action.type === 'reset') return createMessageState(action.message);
  if (action.type === 'update-docs') {
    const doc = state.log.find(entry => entry.station === 'docsentry');
    return doc ? rebuild({ ...state, documented: doc.message }, state.runs) : state;
  }
  const station = action.type === 'visit' ? action.station : action.run.station;
  const index = stationIds.indexOf(station);
  const runs = [...state.runs];
  for (const id of stationIds.slice(0, index + 1)) {
    if (!runs.some(run => run.station === id)) runs.push(defaultRun(id));
  }
  if (action.type === 'run') {
    const existing = runs.findIndex(run => run.station === station);
    runs[existing] = action.run;
  }
  return rebuild(state, runs);
}
