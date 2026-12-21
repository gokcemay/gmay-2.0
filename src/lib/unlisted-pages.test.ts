import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isUnlistedLabResults } from './unlisted-pages';

test('the unlisted results page answers at its folder address only', () => {
  assert.equal(isUnlistedLabResults(new Request('https://gmay.me/ms-lab-a-7k3q/')), true);
  assert.equal(isUnlistedLabResults(new Request('https://gmay.me/ms-lab-a-7k3q')), true);
  assert.equal(isUnlistedLabResults(new Request('https://gmay.me/ms-lab-a-7k3q/', { method: 'HEAD' })), true);
  for (const path of ['/', '/lab', '/KBT', '/ms-lab-a-7k3q/x', '/MS-LAB-A-7K3Q/', '/ms-lab'])
    assert.equal(isUnlistedLabResults(new Request(`https://gmay.me${path}`)), false);
  assert.equal(isUnlistedLabResults(new Request('https://gmay.me/ms-lab-a-7k3q/', { method: 'POST' })), false);
});
