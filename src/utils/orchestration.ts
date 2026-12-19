export type ApprovalDecision = 'pending' | 'approved' | 'revision';

export interface OrchestrationState {
  activeStageIndex: number;
  approvalDecision: ApprovalDecision;
}

export function clampStageIndex(index: number, totalStages: number): number {
  if (totalStages <= 0) return 0;
  if (index < 0) return 0;
  if (index >= totalStages) return totalStages - 1;
  return index;
}

export function stepOrchestrationStage(
  current: OrchestrationState,
  delta: number,
  totalStages: number
): OrchestrationState {
  const nextIndex = clampStageIndex(current.activeStageIndex + delta, totalStages);
  return {
    ...current,
    activeStageIndex: nextIndex,
  };
}

export function applyApprovalDecision(
  current: OrchestrationState,
  decision: ApprovalDecision,
  totalStages: number
): OrchestrationState {
  if (decision === 'approved') {
    return {
      activeStageIndex: clampStageIndex(totalStages - 1, totalStages),
      approvalDecision: 'approved',
    };
  }
  if (decision === 'revision') {
    return {
      activeStageIndex: clampStageIndex(2, totalStages),
      approvalDecision: 'revision',
    };
  }
  return {
    ...current,
    approvalDecision: 'pending',
  };
}

export function getConnectorStatus(
  connectorIndex: number,
  activeStageIndex: number,
  approvalDecision: ApprovalDecision
): 'complete' | 'active' | 'idle' | 'blocked' {
  // Approval gate is index 4; connector 4 leads from Approval (4) to Completed (5)
  if (connectorIndex === 4 && approvalDecision === 'revision') {
    return 'blocked';
  }
  if (connectorIndex < activeStageIndex) {
    if (connectorIndex === 4 && approvalDecision === 'pending') {
      return 'blocked';
    }
    return 'complete';
  }
  if (connectorIndex === activeStageIndex) {
    return 'active';
  }
  return 'idle';
}
