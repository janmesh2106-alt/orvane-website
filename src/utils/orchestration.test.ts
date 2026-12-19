import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyApprovalDecision,
  clampStageIndex,
  getConnectorStatus,
  stepOrchestrationStage,
} from './orchestration';

test('clampStageIndex constrains values within bounds', () => {
  assert.equal(clampStageIndex(-2, 6), 0);
  assert.equal(clampStageIndex(3, 6), 3);
  assert.equal(clampStageIndex(99, 6), 5);
});

test('stepOrchestrationStage advances and rewinds safely', () => {
  const start = { activeStageIndex: 0, approvalDecision: 'pending' as const };
  const next = stepOrchestrationStage(start, 1, 6);
  assert.equal(next.activeStageIndex, 1);

  const clampedBack = stepOrchestrationStage(start, -1, 6);
  assert.equal(clampedBack.activeStageIndex, 0);
});

test('applyApprovalDecision routes approved to Completed and revision to AI Processing', () => {
  const reviewState = { activeStageIndex: 4, approvalDecision: 'pending' as const };
  const approved = applyApprovalDecision(reviewState, 'approved', 6);
  assert.equal(approved.activeStageIndex, 5);
  assert.equal(approved.approvalDecision, 'approved');

  const revision = applyApprovalDecision(reviewState, 'revision', 6);
  assert.equal(revision.activeStageIndex, 2);
  assert.equal(revision.approvalDecision, 'revision');
});

test('getConnectorStatus respects approval gate state', () => {
  assert.equal(getConnectorStatus(4, 5, 'pending'), 'blocked');
  assert.equal(getConnectorStatus(4, 5, 'revision'), 'blocked');
  assert.equal(getConnectorStatus(4, 5, 'approved'), 'complete');
  assert.equal(getConnectorStatus(2, 2, 'pending'), 'active');
  assert.equal(getConnectorStatus(0, 2, 'pending'), 'complete');
});
