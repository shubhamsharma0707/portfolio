import test from 'node:test';
import assert from 'node:assert/strict';
import { createMessageState, messageReducer, defaultMessage } from '../src/state/message.ts';
import {
  stationIds, splitMessage, runRishi, runVaya, runDocSentry, wordDrift,
  teachingReply, runOfficeHours, runDelulu, pickupToken, runDineo, runDirectDine,
} from '../src/state/stations.ts';

const visit = (state, station) => messageReducer(state, { type: 'visit', station });
const run = (state, station, options = {}) => messageReducer(state, { type: 'run', run: { station, ...options } });

test('opening uses the placeholder for empty input and limits input to 80 characters', () => {
  assert.equal(createMessageState('  ').original, defaultMessage);
  assert.equal(createMessageState('a'.repeat(90)).original, 'a'.repeat(80));
  assert.equal(createMessageState('one\ntwo').original, 'one two');
});

test('RISHI splits words and copies short messages to every agent', () => {
  assert.deepEqual(splitMessage('one two three four five six'), ['one two', 'three four', 'five six']);
  assert.deepEqual(splitMessage('hello world'), ['hello world', 'hello world', 'hello world']);
  assert.deepEqual(splitMessage('hello'), ['hello', 'hello', 'hello']);
  assert.equal(runRishi('one two three').message, 'one two three');
});

test('VAYA defaults to refusal and adds punctuation when allowed', () => {
  assert.equal(runVaya('Hello').message, 'Hello');
  assert.equal(runVaya('Hello', true).message, 'Hello!');
});

test('document drift counts replacements, insertions and deletions', () => {
  assert.deepEqual(wordDrift('build a site', 'build a shop'), { count: 1, changed: [2] });
  assert.deepEqual(wordDrift('build a site', 'build a new site'), { count: 1, changed: [] });
  assert.deepEqual(wordDrift('build a new site', 'build a site'), { count: 1, changed: [2] });
  assert.equal(runDocSentry('one two', 'three four').logLine, 'DocSentry: 2 words have drifted');
  assert.equal(runDocSentry('one two').logLine, 'DocSentry: docs match');
});

test('teaching picks the longest word and other stations preserve text', () => {
  assert.equal(teachingReply('Build something with me!'), 'something');
  assert.equal(teachingReply('...'), '');
  assert.match(runOfficeHours('Build something').logLine, /something/);
  assert.equal(runDelulu('Hello').message, 'Hello');
  assert.equal(runDineo('Hello').message, 'Hello');
  assert.match(pickupToken('Hello'), /^\d{2}$/);
  assert.equal(pickupToken('Hello'), pickupToken('Hello'));
  assert.match(runDirectDine('Hello', 'Clinic').logLine, /clinic headline/);
});

test('scrolling to arrival applies defaults in order', () => {
  const state = visit(createMessageState('Build a site'), 'direct-dine');
  assert.equal(state.current, 'Build a site');
  assert.deepEqual(state.log.map(entry => entry.station), stationIds);
  assert.match(state.log[1].logLine, /refused/);
  assert.match(state.log[2].logLine, /docs match/);
});

test('rerunning a station replaces its log and does not repeat its change', () => {
  let state = createMessageState('Hello');
  state = run(state, 'vaya', { allow: true });
  state = visit(state, 'direct-dine');
  state = run(state, 'vaya', { allow: true });
  assert.equal(state.current, 'Hello!');
  assert.equal(state.log.filter(entry => entry.station === 'vaya').length, 1);
  assert.equal(state.documented, 'Hello!');
  state = run(state, 'vaya', { allow: false });
  assert.equal(state.current, 'Hello');
  assert.equal(state.documented, 'Hello');
});

test('editing and updating docs preserves downstream changes and replaces the log', () => {
  let state = visit(createMessageState('Build a site'), 'direct-dine');
  state = run(state, 'docsentry', { edited: 'Build a shop' });
  assert.equal(state.current, 'Build a shop');
  assert.equal(state.documented, 'Build a site');
  assert.match(state.log[2].logLine, /1 word has drifted/);
  state = messageReducer(state, { type: 'update-docs' });
  assert.equal(state.documented, 'Build a shop');
  assert.match(state.log[2].logLine, /docs match/);
  assert.equal(state.log.length, 7);
});

test('changing an upstream message refreshes the document baseline', () => {
  let state = run(createMessageState('Hello'), 'docsentry', { edited: 'Hi' });
  state = run(state, 'vaya', { allow: true });
  assert.equal(state.documented, 'Hello!');
  assert.equal(state.current, 'Hello!');
});

test('reset clears all prior changes and keeps markup as text', () => {
  let state = run(createMessageState('Hello'), 'vaya', { allow: true });
  state = messageReducer(state, { type: 'reset', message: '<img src=x onerror=alert(1)>' });
  assert.equal(state.current, '<img src=x onerror=alert(1)>');
  assert.deepEqual(state.log, []);
  assert.deepEqual(state.runs, []);
});
