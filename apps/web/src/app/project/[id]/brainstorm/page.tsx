'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { apiClient } from '@/lib/api-client';
import type { BrainstormEntry, Project } from '@service-god/core';
import { Loader2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  type BrainstormAnalysisResponse,
  type BrainstormStructuredItem,
  CATEGORY_LABELS,
} from '../wizard-data';

const CATEGORY_MAP: Record<
  BrainstormEntry['category'],
  { label: string; color: string; accent: string }
> = {
  idea: { label: '아이디어', color: 'bg-blue-100 text-blue-700', accent: 'border-blue-200' },
  target: {
    label: '타겟 고객',
    color: 'bg-emerald-100 text-emerald-700',
    accent: 'border-emerald-200',
  },
  problem: { label: '문제', color: 'bg-rose-100 text-rose-700', accent: 'border-rose-200' },
  differentiator: {
    label: '차별점',
    color: 'bg-amber-100 text-amber-700',
    accent: 'border-amber-200',
  },
  risk: { label: '리스크', color: 'bg-orange-100 text-orange-700', accent: 'border-orange-200' },
  question: { label: '질문', color: 'bg-slate-100 text-slate-700', accent: 'border-slate-200' },
};

export default function BrainstormPage() {
  const { id: projectId } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [entries, setEntries] = useState<BrainstormEntry[]>([]);
  const [ideaInput, setIdeaInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [latestAnalysis, setLatestAnalysis] = useState<BrainstormStructuredItem[]>([]);

  useEffect(() => {
    const loadBrainstorm = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const [loadedProject, loadedEntries] = await Promise.all([
          apiClient.get<Project>(`/api/projects/${projectId}`),
          apiClient.get<BrainstormEntry[]>(`/api/projects/${projectId}/brainstorm`),
        ]);

        setProject(loadedProject);
        setEntries(loadedEntries.sort((left, right) => left.order - right.order));
      } catch (loadError) {
        setError(
          loadError instanceof Error ? loadError.message : '브레인스토밍을 불러오지 못했습니다.',
        );
      }

      setIsLoading(false);
    };

    void loadBrainstorm();
  }, [projectId]);

  const stats = useMemo(() => {
    return Object.entries(CATEGORY_LABELS).map(([category, label]) => ({
      category,
      label,
      count: entries.filter((entry) => entry.category === category).length,
    }));
  }, [entries]);

  const handleAnalyze = async () => {
    const trimmedInput = ideaInput.trim();
    if (!trimmedInput) {
      setError('아이디어를 입력한 뒤 AI 분석을 실행하세요.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
      const response = await apiClient.post<BrainstormAnalysisResponse>(
        `/api/projects/${projectId}/brainstorm/analyze`,
        {
          rawTexts: [trimmedInput],
          existingEntries: entries.map((entry) => ({
            category: entry.category,
            text: entry.rawText,
          })),
        },
      );

      if (!response.success) {
        throw new Error(response.error ?? '브레인스토밍 분석에 실패했습니다.');
      }

      const createdEntries = await Promise.all(
        response.data.structured.map((item, index) =>
          apiClient.post<BrainstormEntry>(`/api/projects/${projectId}/brainstorm`, {
            rawText: item.text,
            category: item.category,
            order: entries.length + index,
          }),
        ),
      );

      setEntries((prev) =>
        [...prev, ...createdEntries].sort((left, right) => left.order - right.order),
      );
      setLatestAnalysis(response.data.structured);
      setIdeaInput('');
    } catch (analysisError) {
      setError(
        analysisError instanceof Error
          ? analysisError.message
          : '브레인스토밍 분석에 실패했습니다.',
      );
    }

    setIsAnalyzing(false);
  };

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Step 1 of 5</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">브레인스토밍</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            흩어진 아이디어를 입력하면 AI가 서비스 컨셉, 고객, 문제, 차별점을 구조화합니다.
          </p>
        </div>
        <Card className="min-w-72 border-dashed bg-slate-50/70">
          <CardContent className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="text-sm font-medium">{project?.title ?? '프로젝트 로딩 중'}</p>
              <p className="text-xs text-muted-foreground">현재 정리된 항목 {entries.length}개</p>
            </div>
            <Sparkles className="h-5 w-5 text-amber-500" />
          </CardContent>
        </Card>
      </div>

      {error ? (
        <Card className="border-rose-200 bg-rose-50 text-rose-700">
          <CardContent className="p-4 text-sm">{error}</CardContent>
        </Card>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl">아이디어 입력</CardTitle>
            <CardDescription>
              문장 몇 개만 적어도 됩니다. AI가 중복을 줄이고 핵심 테마를 뽑아냅니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              className="min-h-[260px] resize-none"
              onChange={(event) => setIdeaInput(event.target.value)}
              placeholder="예: AI가 아이디어를 받아 제품 스펙과 마케팅 카피를 자동으로 만들어주면 좋겠다.\n예: 타겟은 1인 창업자와 프리랜서다.\n예: 가장 큰 문제는 생각은 있는데 정리가 안 된다는 점이다."
              value={ideaInput}
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">
                기존 항목을 참고해 같은 아이디어도 더 선명한 구조로 재정리합니다.
              </p>
              <Button disabled={isAnalyzing || !ideaInput.trim()} onClick={handleAnalyze}>
                {isAnalyzing ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                AI 분석
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-xl">카테고리 현황</CardTitle>
              <CardDescription>균형 있게 채워질수록 다음 단계의 품질이 좋아집니다.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {stats.map((item) => (
                <div
                  key={item.category}
                  className="rounded-lg border border-slate-200 bg-white p-3"
                >
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="mt-1 text-2xl font-semibold">{item.count}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-xl">최근 분석</CardTitle>
              <CardDescription>방금 생성된 결과에 confidence를 함께 표시합니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {latestAnalysis.length === 0 ? (
                <p className="text-sm text-muted-foreground">아직 새로 분석된 결과가 없습니다.</p>
              ) : (
                latestAnalysis.map((item) => {
                  const config = CATEGORY_MAP[item.category];

                  return (
                    <div
                      key={`${item.category}-${item.text}`}
                      className={`rounded-xl border ${config.accent} bg-white p-4`}
                    >
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <Badge className={config.color}>{config.label}</Badge>
                        <span className="text-xs text-muted-foreground">
                          신뢰도 {Math.round(item.confidence * 100)}%
                        </span>
                      </div>
                      <p className="text-sm leading-6 text-slate-700">{item.text}</p>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-xl">정리된 브레인스토밍</CardTitle>
          <CardDescription>
            이 단계에서 쌓인 항목이 제품 정의와 이후 AI 생성의 입력값이 됩니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex min-h-40 items-center justify-center text-sm text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 불러오는 중...
            </div>
          ) : entries.length === 0 ? (
            <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
              아직 저장된 항목이 없습니다. 좌측 입력창에서 첫 아이디어를 분석해보세요.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {entries.map((entry) => {
                const config = CATEGORY_MAP[entry.category];
                const confidence = latestAnalysis.find(
                  (item) => item.category === entry.category && item.text === entry.rawText,
                )?.confidence;

                return (
                  <Card key={entry.id} className={`border ${config.accent} bg-white shadow-none`}>
                    <CardContent className="space-y-3 p-5">
                      <div className="flex items-center justify-between gap-3">
                        <Badge className={config.color}>{config.label}</Badge>
                        <span className="text-xs text-muted-foreground">#{entry.order + 1}</span>
                      </div>
                      <p className="text-sm leading-6 text-slate-700">{entry.rawText}</p>
                      {confidence ? (
                        <p className="text-xs text-muted-foreground">
                          최근 분석 신뢰도 {Math.round(confidence * 100)}%
                        </p>
                      ) : null}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button asChild>
          <Link href={`/project/${projectId}/spec`}>다음 단계</Link>
        </Button>
      </div>
    </section>
  );
}
