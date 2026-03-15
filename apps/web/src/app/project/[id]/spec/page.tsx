'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { apiClient } from '@/lib/api-client';
import type { BrainstormEntry, ProductSpec, Project } from '@service-god/core';
import { Loader2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { type SpecResult, extractSpecResult } from '../wizard-data';

const SECTIONS: Array<{ key: keyof SpecResult['spec']; title: string; empty: string }> = [
  { key: 'targetUsers', title: '타겟 사용자', empty: '타겟 사용자가 아직 없습니다.' },
  { key: 'coreProblems', title: '핵심 문제', empty: '핵심 문제가 아직 없습니다.' },
  { key: 'coreFeatures', title: '핵심 기능', empty: '핵심 기능이 아직 없습니다.' },
  { key: 'assumptions', title: '가정사항', empty: '가정사항이 아직 없습니다.' },
];

export default function SpecPage() {
  const { id: projectId } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [brainstormEntries, setBrainstormEntries] = useState<BrainstormEntry[]>([]);
  const [spec, setSpec] = useState<SpecResult['spec'] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const [loadedProject, loadedEntries] = await Promise.all([
          apiClient.get<Project>(`/api/projects/${projectId}`),
          apiClient.get<BrainstormEntry[]>(`/api/projects/${projectId}/brainstorm`),
        ]);

        setProject(loadedProject);
        setBrainstormEntries(loadedEntries.sort((left, right) => left.order - right.order));

        try {
          const loadedSpec = await apiClient.get<ProductSpec>(`/api/projects/${projectId}/spec`);
          setSpec(extractSpecResult(loadedSpec));
        } catch {
          setSpec(null);
        }
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : '제품 정의 데이터를 불러오지 못했습니다.',
        );
      }

      setIsLoading(false);
    };

    void loadData();
  }, [projectId]);

  const brainstormSummary = useMemo(
    () => brainstormEntries.map((entry) => `${entry.category}: ${entry.rawText}`).slice(0, 4),
    [brainstormEntries],
  );

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await apiClient.post<{ success: boolean; data: SpecResult }>(
        `/api/projects/${projectId}/spec/generate`,
        {
          projectName: project?.title ?? '마키나 프로젝트',
          brainstormEntries: brainstormEntries.map((entry) => ({
            category: entry.category,
            text: entry.rawText,
          })),
        },
      );

      setSpec(response.data.spec);

      await apiClient.post<ProductSpec>(`/api/projects/${projectId}/spec`, {
        features: response.data.spec.coreFeatures.map((feature) => ({ title: feature })),
        userStories: response.data.spec.targetUsers.map((user, index) => ({
          actor: user,
          need: response.data.spec.coreProblems[index] ?? response.data.spec.coreProblems[0] ?? '',
        })),
        mvpScope: response.data.spec.summary,
        priorityMatrix: {
          targetUsers: response.data.spec.targetUsers,
          coreProblems: response.data.spec.coreProblems,
          assumptions: response.data.spec.assumptions,
        },
        generatedBy: 'ai',
      });
    } catch (generateError) {
      setError(
        generateError instanceof Error ? generateError.message : '제품 정의 생성에 실패했습니다.',
      );
    }

    setIsGenerating(false);
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Step 2 of 7</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">제품 정의</h1>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            브레인스토밍을 MVP 수준의 제품 요약, 타겟 사용자, 핵심 기능으로 압축합니다.
          </p>
        </div>
        <Button disabled={isGenerating || isLoading} onClick={handleGenerate}>
          {isGenerating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          AI 스펙 생성
        </Button>
      </div>

      {error ? (
        <Card className="border-rose-200 bg-rose-50 text-rose-700">
          <CardContent className="p-4 text-sm">{error}</CardContent>
        </Card>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-xl">입력 데이터</CardTitle>
            <CardDescription>
              브레인스토밍에서 정리된 내용을 바탕으로 스펙을 생성합니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium">프로젝트</p>
              <p className="mt-1 text-sm text-muted-foreground">{project?.title ?? '로딩 중...'}</p>
            </div>
            <div>
              <p className="text-sm font-medium">브레인스토밍 요약</p>
              <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                {brainstormSummary.length === 0 ? (
                  <li>브레인스토밍 항목이 아직 없습니다.</li>
                ) : (
                  brainstormSummary.map((item) => <li key={item}>- {item}</li>)
                )}
              </ul>
            </div>
          </CardContent>
        </Card>

        {isLoading ? (
          <Card className="border-border">
            <CardContent className="flex min-h-80 items-center justify-center text-sm text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 불러오는 중...
            </CardContent>
          </Card>
        ) : spec ? (
          <div className="space-y-6">
            <Card className="border-border bg-foreground text-background">
              <CardHeader>
                <CardTitle className="text-xl text-background">요약</CardTitle>
                <CardDescription className="text-muted-foreground">
                  한 줄로 정리한 MVP 방향입니다.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-8">{spec.summary}</p>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              {SECTIONS.map((section) => {
                const items = spec[section.key] as string[];

                return (
                  <Card key={section.key} className="border-border">
                    <CardHeader>
                      <CardTitle className="text-lg">{section.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {items.length === 0 ? (
                        <p className="text-sm text-muted-foreground">{section.empty}</p>
                      ) : (
                        <ul className="space-y-2 text-sm leading-6 text-card-foreground">
                          {items.map((item) => (
                            <li key={item}>- {item}</li>
                          ))}
                        </ul>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        ) : (
          <Card className="border-dashed">
            <CardContent className="flex min-h-80 items-center justify-center text-center text-sm text-muted-foreground">
              AI 스펙 생성을 실행하면 제품 정의 결과가 여기에 표시됩니다.
            </CardContent>
          </Card>
        )}
      </div>

      <div className="flex items-center justify-between">
        <Button asChild variant="outline">
          <Link href={`/project/${projectId}/brainstorm`}>이전</Link>
        </Button>
        <Button asChild>
          <Link href={`/project/${projectId}/planning`}>다음 단계</Link>
        </Button>
      </div>
    </section>
  );
}
