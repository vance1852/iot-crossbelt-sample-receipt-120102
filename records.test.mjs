import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test("局部切过料边，混样区比例超过容许。", async () => {
  const source = new URL('./fixtures/records.json', import.meta.url);
  const records = JSON.parse(await readFile(source, 'utf8'));
  assert.ok(records.events[2].start[1] < records.flow.lotEdge[0] && records.events[2].end[1] > records.flow.lotEdge[1]);
  assert.ok(records.events[3].carryUpper / records.events[5].net > records.policy.maxCarryFraction);
});
