import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanAnswerText } from '../src/lib/readingCopy.js';

test('passage selections are cleaned before being inserted as answers', () => {
  assert.equal(cleanAnswerText('  tournaments.  '), 'tournaments');
  assert.equal(cleanAnswerText('“climate change.”'), 'climate change');
  assert.equal(cleanAnswerText('(photosynthesis);'), 'photosynthesis');
  assert.equal(cleanAnswerText('line\n  break\tword'), 'line break word');
  assert.equal(cleanAnswerText('3.5'), '3.5');
  assert.equal(cleanAnswerText('  '), '');
});
