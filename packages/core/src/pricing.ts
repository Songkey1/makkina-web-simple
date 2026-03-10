export const PLAN_IDS = ['free', 'starter', 'pro', 'team'] as const;
export type PlanId = (typeof PLAN_IDS)[number];

export type ExportFormat = 'markdown' | 'json' | 'html';

export interface PlanEntitlement {
  planId: PlanId;
  displayName: string;
  monthlyPriceKrw: number;
  annualMonthlyPriceKrw: number;
  projectLimit: number | 'unlimited';
  aiGenerationsPerStep: number | 'unlimited';
  exportFormats: ExportFormat[];
  exportWatermark: boolean;
  historyRetentionDays: number | 'unlimited';
  priorityQueue: boolean;
  teamCollaboration: boolean;
  dedicatedSupport: boolean;
}

export type BlockedAction =
  | 'project_limit'
  | 'ai_generation'
  | 'export_format'
  | 'watermark'
  | 'team_collab';

export const PLAN_ENTITLEMENTS: Record<PlanId, PlanEntitlement> = {
  free: {
    planId: 'free',
    displayName: 'Free',
    monthlyPriceKrw: 0,
    annualMonthlyPriceKrw: 0,
    projectLimit: 1,
    aiGenerationsPerStep: 1,
    exportFormats: ['markdown'],
    exportWatermark: true,
    historyRetentionDays: 7,
    priorityQueue: false,
    teamCollaboration: false,
    dedicatedSupport: false,
  },
  starter: {
    planId: 'starter',
    displayName: 'Starter',
    monthlyPriceKrw: 9900,
    annualMonthlyPriceKrw: 7900,
    projectLimit: 5,
    aiGenerationsPerStep: 3,
    exportFormats: ['markdown', 'json'],
    exportWatermark: false,
    historyRetentionDays: 30,
    priorityQueue: false,
    teamCollaboration: false,
    dedicatedSupport: false,
  },
  pro: {
    planId: 'pro',
    displayName: 'Pro',
    monthlyPriceKrw: 19000,
    annualMonthlyPriceKrw: 15200,
    projectLimit: 'unlimited',
    aiGenerationsPerStep: 'unlimited',
    exportFormats: ['markdown', 'json', 'html'],
    exportWatermark: false,
    historyRetentionDays: 'unlimited',
    priorityQueue: true,
    teamCollaboration: false,
    dedicatedSupport: false,
  },
  team: {
    planId: 'team',
    displayName: 'Team',
    monthlyPriceKrw: 49000,
    annualMonthlyPriceKrw: 39200,
    projectLimit: 'unlimited',
    aiGenerationsPerStep: 'unlimited',
    exportFormats: ['markdown', 'json', 'html'],
    exportWatermark: false,
    historyRetentionDays: 'unlimited',
    priorityQueue: true,
    teamCollaboration: true,
    dedicatedSupport: true,
  },
};

const UPSELL_MESSAGES: Record<PlanId, Record<BlockedAction, string>> = {
  free: {
    project_limit:
      'Free 플랜은 프로젝트를 1개까지 만들 수 있어요. Starter로 업그레이드해 최대 5개 프로젝트를 관리해보세요.',
    ai_generation:
      'Free 플랜은 단계별 AI 생성을 1회까지 제공해요. Starter로 업그레이드해 더 많은 초안을 빠르게 비교해보세요.',
    export_format:
      'Free 플랜은 Markdown 내보내기만 지원해요. Starter로 JSON을, Pro 이상으로 HTML까지 내보낼 수 있어요.',
    watermark:
      'Free 플랜 내보내기에는 워터마크가 포함돼요. Starter로 업그레이드해 워터마크 없이 결과물을 공유하세요.',
    team_collab:
      '팀 협업은 Team 플랜에서 제공돼요. Team으로 업그레이드해 팀원과 함께 프로젝트를 운영하세요.',
  },
  starter: {
    project_limit:
      'Starter 플랜은 프로젝트를 5개까지 만들 수 있어요. Pro로 업그레이드해 프로젝트 수 제한 없이 운영하세요.',
    ai_generation:
      'Starter 플랜은 단계별 AI 생성을 3회까지 제공해요. Pro로 업그레이드해 원하는 만큼 생성해보세요.',
    export_format:
      'Starter 플랜은 Markdown과 JSON 내보내기를 지원해요. Pro로 업그레이드해 HTML 내보내기까지 활용하세요.',
    watermark: 'Starter 플랜은 이미 워터마크 제거가 포함돼 있어요.',
    team_collab:
      'Starter 플랜은 팀 협업을 지원하지 않아요. Team으로 업그레이드해 멤버와 함께 작업하세요.',
  },
  pro: {
    project_limit:
      'Pro 플랜은 프로젝트 수 제한이 없어요. 더 큰 운영 지원이 필요하면 Team 플랜을 검토해보세요.',
    ai_generation:
      'Pro 플랜은 AI 생성 제한이 없어요. 팀 단위 운영이 필요하면 Team 플랜으로 확장하세요.',
    export_format: 'Pro 플랜은 모든 내보내기 형식을 이미 지원해요.',
    watermark: 'Pro 플랜은 이미 워터마크 없이 결과물을 내보낼 수 있어요.',
    team_collab:
      '팀 협업은 Team 플랜에서 제공돼요. Team으로 업그레이드해 공동 작업과 운영을 한곳에서 관리하세요.',
  },
  team: {
    project_limit: 'Team 플랜은 프로젝트 수 제한이 없어요.',
    ai_generation: 'Team 플랜은 AI 생성 제한이 없어요.',
    export_format: 'Team 플랜은 모든 내보내기 형식을 이미 지원해요.',
    watermark: 'Team 플랜은 이미 워터마크 없는 내보내기를 지원해요.',
    team_collab: 'Team 플랜은 이미 팀 협업 기능을 포함하고 있어요.',
  },
};

export function canCreateProject(planId: PlanId, currentCount: number): boolean {
  const { projectLimit } = PLAN_ENTITLEMENTS[planId];

  return projectLimit === 'unlimited' || currentCount < projectLimit;
}

export function canGenerateAI(planId: PlanId, generationsThisStep: number): boolean {
  const { aiGenerationsPerStep } = PLAN_ENTITLEMENTS[planId];

  return aiGenerationsPerStep === 'unlimited' || generationsThisStep < aiGenerationsPerStep;
}

export function isExportFormatAllowed(planId: PlanId, format: ExportFormat): boolean {
  return PLAN_ENTITLEMENTS[planId].exportFormats.includes(format);
}

export function getUpsellPlan(planId: PlanId): PlanId | null {
  switch (planId) {
    case 'free':
      return 'starter';
    case 'starter':
      return 'pro';
    case 'pro':
      return 'team';
    case 'team':
      return null;
  }
}

export function getUpsellMessage(planId: PlanId, blockedAction: BlockedAction): string {
  return UPSELL_MESSAGES[planId][blockedAction];
}
