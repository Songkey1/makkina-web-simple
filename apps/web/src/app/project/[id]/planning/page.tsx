'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { apiClient } from '@/lib/api-client';
import type { ProductSpec, Project } from '@service-god/core';
import { ChevronDown, ChevronUp, Layout, Loader2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { extractSpecResult } from '../wizard-data';

interface PlanningPageData {
  id: string;
  name: string;
  path: string;
  purpose: string;
  keyComponents: unknown[];
  userFlows: unknown[];
  conceptNote: string;
  priority: string;
  pageType: string;
  order: number;
  generatedBy: string;
}

const PRIORITY_LABELS: Record<string, string> = {
  must: 'Must',
  should: 'Should',
  could: 'Could',
};

const PRIORITY_COLORS: Record<string, string> = {
  must: 'bg-rose-100 text-rose-700',
  should: 'bg-amber-100 text-amber-700',
  could: 'bg-slate-100 text-slate-600',
};

const PAGE_TYPE_LABELS: Record<string, string> = {
  landing: '랜딩',
  dashboard: '대시보드',
  list: '목록',
  detail: '상세',
  form: '폼',
  auth: '인증',
  etc: '기타',
};

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string');
}

function PlanningPageCard({ page }: { page: PlanningPageData }) {
  const [expanded, setExpanded] = useState(false);
  const keyComponents = toStringArray(page.keyComponents);
  const userFlows = toStringArray(page.userFlows);

  return (
    <Card className="border-slate-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <CardTitle className="text-base">{page.name}</CardTitle>
              <span className="text-xs text-muted-foreground font-mono">{page.path}</span>
            </div>
            <CardDescription className="mt-1">{page.purpose}</CardDescription>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${PRIORITY_COLORS[page.priority] ?? 'bg-slate-100 text-slate-600'}`}
            >
              {PRIORITY_LABELS[page.priority] ?? page.priority}
            </span>
            <span className="inline-flex items-center rounded-full bg-blue-50 text-blue-700 px-2 py-0.5 text-xs font-medium">
              {PAGE_TYPE_LABELS[page.pageType] ?? page.pageType}
            </span>
          </div>
        </div>
      </CardHeader>
      {expanded && (
        <CardContent className="pt-0 space-y-3">
          {keyComponents.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1.5">핵심 컴포넌트</p>
              <div className="flex flex-wrap gap-1.5">
                {keyComponents.map((comp) => (
                  <span
                    key={comp}
                    className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          )}
          {userFlows.length > 0 && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1.5">사용자 흐름</p>
              <ul className="space-y-1 text-xs text-slate-700">
                {userFlows.map((flow) => (
                  <li key={flow}>- {flow}</li>
                ))}
              </ul>
            </div>
          )}
          {page.conceptNote && (
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1">컨셉 메모</p>
              <p className="text-xs text-slate-600 leading-5">{page.conceptNote}</p>
            </div>
          )}
        </CardContent>
      )}
      <div className="px-6 pb-3">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          {expanded ? (
            <>
              <ChevronUp className="h-3 w-3" /> 접기
            </>
          ) : (
            <>
              <ChevronDown className="h-3 w-3" /> 상세 보기
            </>
          )}
        </button>
      </div>
    </Card>
  );
}

export default function PlanningPage() {
  const { id: projectId } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [spec, setSpec] = useState<ReturnType<typeof extractSpecResult>>(null);
  const [pages, setPages] = useState<PlanningPageData[]>([]);
  const [siteStructure, setSiteStructure] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const [loadedProject, loadedSpec] = await Promise.all([
          apiClient.get<Project>(`/api/projects/${projectId}`),
          apiClient.get<ProductSpec>(`/api/projects/${projectId}/spec`).catch(() => null),
        ]);

        setProject(loadedProject);
        setSpec(extractSpecResult(loadedSpec));

        try {
          const loadedPages = await apiClient.get<PlanningPageData[]>(
            `/api/projects/${projectId}/planning`,
          );
          setPages(loadedPages.sort((a, b) => a.order - b.order));
        } catch {
          setPages([]);
        }
      } catch (loadError) {
        setError(
          loadError instanceof Error ? loadError.message : '기획 데이터를 불러오지 못했습니다.',
        );
      }

      setIsLoading(false);
    };

    void loadData();
  }, [projectId]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await apiClient.post<{
        success: boolean;
        data: { pages: PlanningPageData[]; siteStructure: string };
      }>(`/api/projects/${projectId}/planning/generate`, {
        productSummary: spec?.summary ?? project?.description ?? project?.title ?? '',
        targetUsers: spec?.targetUsers ?? [],
        coreFeatures: spec?.coreFeatures ?? [],
      });

      const generatedPages = response.data.pages;
      setSiteStructure(response.data.siteStructure);

      await apiClient.post(`/api/projects/${projectId}/planning`, {
        pages: generatedPages.map((page, idx) => ({
          name: page.name,
          path: page.path,
          purpose: page.purpose,
          keyComponents: toStringArray(page.keyComponents),
          userFlows: toStringArray(page.userFlows),
          conceptNote: page.conceptNote,
          priority: page.priority,
          pageType: page.pageType,
          order: idx + 1,
          generatedBy: 'ai',
        })),
      });

      const savedPages = await apiClient.get<PlanningPageData[]>(
        `/api/projects/${projectId}/planning`,
      );
      setPages(savedPages.sort((a, b) => a.order - b.order));
    } catch (generateError) {
      setError(
        generateError instanceof Error ? generateError.message : '기획 생성에 실패했습니다.',
      );
    }

    setIsGenerating(false);
  };

  const mustPages = useMemo(() => pages.filter((p) => p.priority === 'must'), [pages]);
  const shouldPages = useMemo(() => pages.filter((p) => p.priority === 'should'), [pages]);
  const couldPages = useMemo(() => pages.filter((p) => p.priority === 'could'), [pages]);

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Step 3 of 6</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">서비스 기획</h1>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            제품 정의를 바탕으로 서비스에 필요한 화면 목록과 각 페이지의 역할을 기획합니다.
          </p>
        </div>
        <Button disabled={isGenerating || isLoading} onClick={handleGenerate}>
          {isGenerating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          AI 기획 생성
        </Button>
      </div>

      {error ? (
        <Card className="border-rose-200 bg-rose-50 text-rose-700">
          <CardContent className="p-4 text-sm">{error}</CardContent>
        </Card>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-xl">입력 데이터</CardTitle>
            <CardDescription>제품 정의 결과를 바탕으로 화면 기획을 생성합니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium">프로젝트</p>
              <p className="mt-1 text-sm text-muted-foreground">{project?.title ?? '로딩 중...'}</p>
            </div>
            {spec && (
              <>
                <div>
                  <p className="text-sm font-medium">제품 요약</p>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-3">{spec.summary}</p>
                </div>
                <div>
                  <p className="text-sm font-medium">핵심 기능</p>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {spec.coreFeatures.slice(0, 4).map((feature) => (
                      <li key={feature}>- {feature}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
            {!spec && !isLoading && (
              <p className="text-sm text-muted-foreground">
                제품 정의 단계를 먼저 완료하면 더 정확한 기획이 생성됩니다.
              </p>
            )}
          </CardContent>
        </Card>

        {isLoading ? (
          <Card className="border-slate-200">
            <CardContent className="flex min-h-80 items-center justify-center text-sm text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 불러오는 중...
            </CardContent>
          </Card>
        ) : pages.length > 0 ? (
          <div className="space-y-6">
            {siteStructure && (
              <Card className="border-slate-200 bg-slate-950 text-slate-50">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-50">사이트 구조</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-7 text-slate-300">{siteStructure}</p>
                </CardContent>
              </Card>
            )}

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Layout className="h-4 w-4" />
              <span>총 {pages.length}개 페이지</span>
              <span className="text-slate-300">·</span>
              <span className="text-rose-600">Must {mustPages.length}</span>
              <span className="text-slate-300">·</span>
              <span className="text-amber-600">Should {shouldPages.length}</span>
              <span className="text-slate-300">·</span>
              <span className="text-slate-500">Could {couldPages.length}</span>
            </div>

            {mustPages.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-sm font-semibold text-rose-700">Must - MVP 필수</h2>
                {mustPages.map((page) => (
                  <PlanningPageCard key={page.id} page={page} />
                ))}
              </div>
            )}

            {shouldPages.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-sm font-semibold text-amber-700">Should - 빠른 후속</h2>
                {shouldPages.map((page) => (
                  <PlanningPageCard key={page.id} page={page} />
                ))}
              </div>
            )}

            {couldPages.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-sm font-semibold text-slate-500">Could - 장기 확장</h2>
                {couldPages.map((page) => (
                  <PlanningPageCard key={page.id} page={page} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <Card className="border-dashed">
            <CardContent className="flex min-h-80 items-center justify-center text-center text-sm text-muted-foreground">
              AI 기획 생성을 실행하면 서비스 화면 목록이 여기에 표시됩니다.
            </CardContent>
          </Card>
        )}
      </div>

      <div className="flex items-center justify-between">
        <Button asChild variant="outline">
          <Link href={`/project/${projectId}/spec`}>이전</Link>
        </Button>
        <Button asChild>
          <Link href={`/project/${projectId}/marketing`}>다음 단계</Link>
        </Button>
      </div>
    </section>
  );
}
