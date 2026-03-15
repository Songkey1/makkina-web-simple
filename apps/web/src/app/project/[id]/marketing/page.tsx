'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { apiClient } from '@/lib/api-client';
import type { BrainstormEntry, MarketingAsset, ProductSpec, Project } from '@service-god/core';
import { Loader2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  type MarketingResult,
  deriveAudience,
  deriveSummary,
  extractMarketingResult,
  extractSpecResult,
  getNextMarketingVersion,
} from '../wizard-data';

const SECTION_MAP: Array<{
  key: keyof MarketingResult['strategy'];
  title: string;
}> = [
  { key: 'keyMessages', title: '핵심 메시지' },
  { key: 'channelIdeas', title: '채널 아이디어' },
  { key: 'launchHooks', title: '런치 훅' },
];

export default function MarketingPage() {
  const { id: projectId } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [brainstormEntries, setBrainstormEntries] = useState<BrainstormEntry[]>([]);
  const [assets, setAssets] = useState<MarketingAsset[]>([]);
  const [productSpec, setProductSpec] = useState<ProductSpec | null>(null);
  const [strategy, setStrategy] = useState<MarketingResult['strategy'] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const [loadedProject, loadedEntries, loadedAssets] = await Promise.all([
          apiClient.get<Project>(`/api/projects/${projectId}`),
          apiClient.get<BrainstormEntry[]>(`/api/projects/${projectId}/brainstorm`),
          apiClient.get<MarketingAsset[]>(`/api/projects/${projectId}/marketing`),
        ]);

        setProject(loadedProject);
        setBrainstormEntries(loadedEntries.sort((left, right) => left.order - right.order));
        setAssets(loadedAssets);
        setStrategy(extractMarketingResult(loadedAssets));

        try {
          const loadedSpec = await apiClient.get<ProductSpec>(`/api/projects/${projectId}/spec`);
          setProductSpec(loadedSpec);
        } catch {
          setProductSpec(null);
        }
      } catch (loadError) {
        setError(
          loadError instanceof Error ? loadError.message : '마케팅 데이터를 불러오지 못했습니다.',
        );
      }

      setIsLoading(false);
    };

    void loadData();
  }, [projectId]);

  const spec = useMemo(() => extractSpecResult(productSpec), [productSpec]);
  const audience = useMemo(
    () => deriveAudience(brainstormEntries, spec),
    [brainstormEntries, spec],
  );
  const productSummary = useMemo(
    () => deriveSummary(project, spec, brainstormEntries),
    [brainstormEntries, project, spec],
  );

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await apiClient.post<{ success: boolean; data: MarketingResult }>(
        `/api/projects/${projectId}/marketing/generate`,
        {
          productSummary,
          audience,
        },
      );

      const version = getNextMarketingVersion(assets);
      const createdAssets = await Promise.all([
        apiClient.post<MarketingAsset>(`/api/projects/${projectId}/marketing`, {
          type: 'onepager',
          content: response.data.strategy.positioning,
          tone: 'strategic',
          generatedBy: 'ai',
          version,
        }),
        apiClient.post<MarketingAsset>(`/api/projects/${projectId}/marketing`, {
          type: 'landing',
          content: response.data.strategy.keyMessages.join('\n'),
          tone: 'conversion',
          generatedBy: 'ai',
          version,
        }),
        apiClient.post<MarketingAsset>(`/api/projects/${projectId}/marketing`, {
          type: 'channel',
          content: response.data.strategy.channelIdeas.join('\n'),
          tone: 'distribution',
          generatedBy: 'ai',
          version,
        }),
        apiClient.post<MarketingAsset>(`/api/projects/${projectId}/marketing`, {
          type: 'sns',
          content: response.data.strategy.launchHooks.join('\n'),
          tone: 'launch',
          generatedBy: 'ai',
          version,
        }),
      ]);

      setAssets((prev) => [...prev, ...createdAssets]);
      setStrategy(response.data.strategy);
    } catch (generateError) {
      setError(
        generateError instanceof Error ? generateError.message : '마케팅 전략 생성에 실패했습니다.',
      );
    }

    setIsGenerating(false);
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Step 5 of 7</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">마케팅 카피</h1>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            제품 정의를 바탕으로 포지셔닝, 핵심 메시지, 채널 아이디어를 한 번에 뽑아냅니다.
          </p>
        </div>
        <Button disabled={isGenerating || isLoading} onClick={handleGenerate}>
          {isGenerating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          AI 생성
        </Button>
      </div>

      {error ? (
        <Card className="border-rose-200 bg-rose-50 text-rose-700">
          <CardContent className="p-4 text-sm">{error}</CardContent>
        </Card>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-xl">생성 컨텍스트</CardTitle>
            <CardDescription>AI에 전달되는 제품 설명과 대상 고객입니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium">제품 요약</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{productSummary}</p>
            </div>
            <div>
              <p className="text-sm font-medium">오디언스</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {audience.map((segment) => (
                  <span
                    key={segment}
                    className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground"
                  >
                    {segment}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {isLoading ? (
          <Card className="border-border">
            <CardContent className="flex min-h-80 items-center justify-center text-sm text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 불러오는 중...
            </CardContent>
          </Card>
        ) : strategy ? (
          <div className="space-y-6">
            <Card className="border-emerald-200 bg-emerald-50">
              <CardHeader>
                <CardTitle className="text-xl">포지셔닝</CardTitle>
                <CardDescription>고객이 이 제품을 기억해야 하는 한 문장입니다.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-8 text-emerald-950">{strategy.positioning}</p>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-3">
              {SECTION_MAP.map((section) => {
                const items = strategy[section.key] as string[];

                return (
                  <Card key={section.key} className="border-border">
                    <CardHeader>
                      <CardTitle className="text-lg">{section.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {items.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                          아직 생성된 내용이 없습니다.
                        </p>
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
              AI 생성을 실행하면 포지셔닝과 채널 전략이 여기에 표시됩니다.
            </CardContent>
          </Card>
        )}
      </div>

      <div className="flex items-center justify-between">
        <Button asChild variant="outline">
          <Link href={`/project/${projectId}/branding`}>이전</Link>
        </Button>
        <Button asChild>
          <Link href={`/project/${projectId}/pricing`}>다음 단계</Link>
        </Button>
      </div>
    </section>
  );
}
