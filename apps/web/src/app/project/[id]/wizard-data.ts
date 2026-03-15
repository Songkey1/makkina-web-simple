import type {
  BrainstormEntry,
  BrandIdentity,
  MarketingAsset,
  PricingPlan,
  ProductSpec,
  Project,
} from '@service-god/core';

export interface BrainstormStructuredItem {
  category: BrainstormEntry['category'];
  text: string;
  confidence: number;
}

export interface BrainstormAnalysisResponse {
  success: boolean;
  data: {
    structured: BrainstormStructuredItem[];
  };
  error?: string;
}

export interface SpecResult {
  spec: {
    summary: string;
    targetUsers: string[];
    coreProblems: string[];
    coreFeatures: string[];
    assumptions: string[];
  };
}

export interface MarketingResult {
  strategy: {
    positioning: string;
    keyMessages: string[];
    channelIdeas: string[];
    launchHooks: string[];
  };
}

export interface BrandingResult {
  brandNames: Array<{ korean: string; english: string; meaning: string }>;
  selectedName: { korean: string; english: string; meaning: string } | null;
  tagline: string;
  brandStory: string;
  toneOfVoice: string[];
  colorPalette: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  } | null;
  typography: {
    heading: string;
    body: string;
    accent: string;
  } | null;
  logoDirection: string;
  brandValues: string[];
  targetEmotion: string;
}

export interface PricingResult {
  pricing: {
    recommendedTiers: Array<{
      name: string;
      monthlyPrice: number;
      features: string[];
    }>;
    rationale: string[];
  };
}

export interface ExportSection {
  title: string;
  content: string;
}

export const CATEGORY_LABELS: Record<BrainstormEntry['category'], string> = {
  idea: '아이디어',
  target: '타겟 고객',
  problem: '문제',
  differentiator: '차별점',
  risk: '리스크',
  question: '질문',
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => {
      if (typeof item === 'string') {
        return item.trim();
      }

      if (isRecord(item)) {
        const candidateKeys = ['title', 'name', 'feature', 'description', 'summary', 'content'];

        for (const key of candidateKeys) {
          const candidate = item[key];
          if (typeof candidate === 'string' && candidate.trim().length > 0) {
            return candidate.trim();
          }
        }
      }

      return null;
    })
    .filter((item): item is string => Boolean(item));
}

function toMultilineArray(content: string): string[] {
  return content
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

function getPriorityArray(priorityMatrix: ProductSpec['priorityMatrix'], key: string): string[] {
  if (!isRecord(priorityMatrix)) {
    return [];
  }

  return toStringArray(priorityMatrix[key]);
}

export function extractSpecResult(spec: ProductSpec | null): SpecResult['spec'] | null {
  if (!spec) {
    return null;
  }

  return {
    summary: spec.mvpScope,
    targetUsers: getPriorityArray(spec.priorityMatrix, 'targetUsers'),
    coreProblems: getPriorityArray(spec.priorityMatrix, 'coreProblems'),
    coreFeatures: toStringArray(spec.features),
    assumptions: getPriorityArray(spec.priorityMatrix, 'assumptions'),
  };
}

function pickLatestAsset(
  assets: MarketingAsset[],
  type: MarketingAsset['type'],
): MarketingAsset | null {
  return (
    assets
      .filter((asset) => asset.type === type)
      .sort((left, right) => right.version - left.version)[0] ?? null
  );
}

export function extractMarketingResult(
  assets: MarketingAsset[],
): MarketingResult['strategy'] | null {
  if (assets.length === 0) {
    return null;
  }

  const positioningAsset = pickLatestAsset(assets, 'onepager');
  const keyMessagesAsset = pickLatestAsset(assets, 'landing');
  const channelIdeasAsset = pickLatestAsset(assets, 'naming');
  const launchHooksAsset = pickLatestAsset(assets, 'sns');

  if (!positioningAsset && !keyMessagesAsset && !channelIdeasAsset && !launchHooksAsset) {
    return null;
  }

  return {
    positioning: positioningAsset?.content ?? '',
    keyMessages: keyMessagesAsset ? toMultilineArray(keyMessagesAsset.content) : [],
    channelIdeas: channelIdeasAsset ? toMultilineArray(channelIdeasAsset.content) : [],
    launchHooks: launchHooksAsset ? toMultilineArray(launchHooksAsset.content) : [],
  };
}

export function extractPricingResult(plan: PricingPlan | null): PricingResult['pricing'] | null {
  if (!plan) {
    return null;
  }

  return {
    recommendedTiers: plan.tiers.map((tier) => ({
      name: tier.name,
      monthlyPrice: tier.price,
      features: tier.features,
    })),
    rationale: isStringArray(plan.rationale)
      ? plan.rationale
      : typeof plan.rationale === 'string'
        ? toMultilineArray(plan.rationale)
        : [],
  };
}

export function extractBrandingResult(data: BrandIdentity | null): BrandingResult | null {
  if (!data) return null;
  return {
    brandNames: Array.isArray(data.brandNames) ? data.brandNames : [],
    selectedName: data.selectedName ?? null,
    tagline: data.tagline ?? '',
    brandStory: data.brandStory ?? '',
    toneOfVoice: Array.isArray(data.toneOfVoice) ? data.toneOfVoice : [],
    colorPalette: data.colorPalette ?? null,
    typography: data.typography ?? null,
    logoDirection: data.logoDirection ?? '',
    brandValues: Array.isArray(data.brandValues) ? data.brandValues : [],
    targetEmotion: data.targetEmotion ?? '',
  };
}

export function getNextMarketingVersion(assets: MarketingAsset[]): number {
  const currentVersion = assets.reduce((max, asset) => Math.max(max, asset.version), 0);
  return currentVersion + 1;
}

export function deriveSummary(
  project: Project | null,
  spec: SpecResult['spec'] | null,
  brainstormEntries: BrainstormEntry[],
): string {
  if (spec?.summary) {
    return spec.summary;
  }

  if (project?.description) {
    return project.description;
  }

  const ideas = brainstormEntries
    .filter((entry) => entry.category === 'idea' || entry.category === 'problem')
    .map((entry) => entry.rawText.trim())
    .filter(Boolean)
    .slice(0, 3);

  return ideas.join(' ') || `${project?.title ?? '마키나 프로젝트'}를 위한 초기 전략 초안`;
}

export function deriveAudience(
  brainstormEntries: BrainstormEntry[],
  spec: SpecResult['spec'] | null,
): string[] {
  if (spec?.targetUsers.length) {
    return spec.targetUsers;
  }

  const audience = brainstormEntries
    .filter((entry) => entry.category === 'target')
    .map((entry) => entry.rawText.trim())
    .filter(Boolean);

  return audience.length > 0 ? audience : ['1인 창업자', '프리랜서'];
}

export function deriveTargetMarket(
  brainstormEntries: BrainstormEntry[],
  spec: SpecResult['spec'] | null,
): string {
  const audience = deriveAudience(brainstormEntries, spec);
  return audience.join(', ') || '한국 1인 창업자';
}

export function buildExportSections(args: {
  project: Project | null;
  brainstormEntries: BrainstormEntry[];
  spec: SpecResult['spec'] | null;
  branding: BrandingResult | null;
  marketing: MarketingResult['strategy'] | null;
  pricing: PricingResult['pricing'] | null;
}): ExportSection[] {
  const sections: ExportSection[] = [];
  const { project, brainstormEntries, spec, branding, marketing, pricing } = args;

  sections.push({
    title: '프로젝트 개요',
    content: [
      `프로젝트명: ${project?.title ?? '마키나 프로젝트'}`,
      `설명: ${deriveSummary(project, spec, brainstormEntries)}`,
    ].join('\n'),
  });

  if (brainstormEntries.length > 0) {
    sections.push({
      title: '브레인스토밍',
      content: brainstormEntries
        .map((entry) => `- ${CATEGORY_LABELS[entry.category]}: ${entry.rawText}`)
        .join('\n'),
    });
  }

  if (spec) {
    sections.push({
      title: '제품 정의',
      content: [
        `요약: ${spec.summary}`,
        `타겟 사용자: ${spec.targetUsers.join(', ') || '없음'}`,
        `핵심 문제: ${spec.coreProblems.join(', ') || '없음'}`,
        `핵심 기능: ${spec.coreFeatures.join(', ') || '없음'}`,
        `가정사항: ${spec.assumptions.join(', ') || '없음'}`,
      ].join('\n'),
    });
  }

  if (branding) {
    const brandName = branding.selectedName
      ? `${branding.selectedName.korean} (${branding.selectedName.english})`
      : branding.brandNames[0]
        ? `${branding.brandNames[0].korean} (${branding.brandNames[0].english})`
        : '';
    const parts: string[] = [];
    if (brandName) parts.push(`브랜드명: ${brandName}`);
    if (branding.tagline) parts.push(`태그라인: ${branding.tagline}`);
    if (branding.brandValues.length > 0)
      parts.push(`브랜드 가치: ${branding.brandValues.join(', ')}`);
    if (branding.toneOfVoice.length > 0) parts.push(`톤앤매너: ${branding.toneOfVoice.join(', ')}`);
    if (branding.logoDirection) parts.push(`로고 방향: ${branding.logoDirection}`);
    if (branding.brandStory) parts.push(`브랜드 스토리: ${branding.brandStory}`);
    if (parts.length > 0) {
      sections.push({ title: '브랜드 아이덴티티', content: parts.join('\n') });
    }
  }

  if (marketing) {
    sections.push({
      title: '마케팅 전략',
      content: [
        `포지셔닝: ${marketing.positioning}`,
        `핵심 메시지: ${marketing.keyMessages.join(', ') || '없음'}`,
        `채널 아이디어: ${marketing.channelIdeas.join(', ') || '없음'}`,
        `런치 훅: ${marketing.launchHooks.join(', ') || '없음'}`,
      ].join('\n'),
    });
  }

  if (pricing) {
    sections.push({
      title: '가격 설계',
      content: [
        ...pricing.recommendedTiers.map(
          (tier) =>
            `- ${tier.name}: 월 ${tier.monthlyPrice.toLocaleString('ko-KR')}원 (${tier.features.join(', ')})`,
        ),
        `근거: ${pricing.rationale.join(', ') || '없음'}`,
      ].join('\n'),
    });
  }

  return sections;
}

export function serializeExportSections(sections: ExportSection[]): string[] {
  return sections.map((section) => `${section.title}\n${section.content}`);
}

export function renderExportContent(
  format: 'markdown' | 'json' | 'html',
  projectName: string,
  sections: ExportSection[],
): string {
  if (format === 'json') {
    return JSON.stringify({ projectName, sections }, null, 2);
  }

  if (format === 'html') {
    const body = sections
      .map(
        (section) =>
          `<section><h2>${section.title}</h2><p>${section.content
            .split('\n')
            .join('</p><p>')}</p></section>`,
      )
      .join('');

    return `<!doctype html><html lang="ko"><head><meta charset="utf-8" /><title>${projectName}</title></head><body><main><h1>${projectName}</h1>${body}</main></body></html>`;
  }

  return [
    `# ${projectName}`,
    ...sections.map((section) => `## ${section.title}\n${section.content}`),
  ].join('\n\n');
}
