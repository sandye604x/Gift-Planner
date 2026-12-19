import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleData, calculateStats, daysUntilChristmas } from '../src/data.js';

test('dashboard statistics derive from recipient and gift data', () => {
  const {recipients,gifts}=sampleData(2026);
  const result=calculateStats(recipients,gifts);
  assert.equal(result.totalBudget,900);
  assert.equal(result.spent,246);
  assert.equal(result.remaining,654);
  assert.equal(result.recipients,5);
  assert.equal(result.totalGifts,6);
  assert.equal(result.purchased,2);
  assert.equal(result.pending,4);
  assert.equal(result.needsGifts,3);
});
test('updating status and purchase price changes spent totals', () => {
  const {recipients,gifts}=sampleData(2026);
  const changed=gifts.map(g=>g.id==='g2'?{...g,status:'ordered',purchasePrice:35}:g);
  assert.equal(calculateStats(recipients,changed).spent,281);
  const unbought=changed.map(g=>g.id==='g2'?{...g,status:'to-buy'}:g);
  assert.equal(calculateStats(recipients,unbought).spent,246);
});
test('removing recipients and gifts changes totals', () => {
  const {recipients,gifts}=sampleData(2026);
  const kept=recipients.filter(r=>r.id!=='r2');
  const remaining=gifts.filter(g=>g.recipientId!=='r2');
  const result=calculateStats(kept,remaining);
  assert.equal(result.totalBudget,640);
  assert.equal(result.spent,107);
  assert.equal(result.totalGifts,4);
});
test('countdown uses selected year and date', () => {
  assert.equal(daysUntilChristmas(2026,new Date('2026-12-18T12:00:00')),7);
  assert.equal(daysUntilChristmas(2026,new Date('2026-12-26T12:00:00')),0);
});
