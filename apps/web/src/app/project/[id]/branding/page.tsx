'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { apiClient } from '@/lib/api-client';
import type { BrainstormEntry, BrandIdentity, ProductSpec, Project } from '@service-god/core';
import { Loader2, Palette, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  type BrandingResult,
  deriveSummary,
  extractBrandingResult,
  extractSpecResult,
} from '../wizard-data';

export default function BrandingPage() {
  const { id: projectId } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [brainstormEntries, setBrainstormEntries] = useState<BrainstormEntry[]>([]);
  const [productSpec, setProductSpec] = useState<ProductSpec | null>(null);
  const [branding, setBranding] = useState<BrandingResult | null>(null);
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
          setProductSpec(loadedSpec);
        } catch {
          setProductSpec(null);
        }

        try {
          const loadedBranding = await apiClient.get<BrandIdentity>(
            `/api/projects/${projectId}/branding`,
          );
          setBranding(extractBrandingResult(loadedBranding));
        } catch {
          setBranding(null);
        }
      } catch (loadError) {
        setError(
          loadError instanceof Error ? loadError.message : '브랜딩 데이터를 불러오지 못했습니다.',
        );
      }

      setIsLoading(false);
    };

    void loadData();
  }, [projectId]);

  const spec = useMemo(() => extractSpecResult(productSpec), [productSpec]);
  const productSummary = useMemo(
    () => deriveSummary(project, spec, brainstormEntries),
    [brainstormEntries, project, spec],
  );

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await apiClient.post<{ success: boolean; data: BrandingResult }>(
        `/api/projects/${projectId}/branding/generate`,
        {
          productSummary: deriveSummary(project, spec, brainstormEntries),
          targetUsers: spec?.targetUsers ?? [],
          coreProblems: spec?.coreProblems ?? [],
          coreFeatures: spec?.coreFeatures ?? [],
        },
      );

      await apiClient.post(`/api/projects/${projectId}/branding`, {
        brandNames: response.data.brandNames,
        tagline: response.data.tagline,
        brandStory: response.data.brandStory,
        toneOfVoice: response.data.toneOfVoice,
        colorPalette: response.data.colorPalette,
        typography: response.data.typography,
        logoDirection: response.data.logoDirection,
        brandValues: response.data.brandValues,
        targetEmotion: response.data.targetEmotion,
        generatedBy: 'ai',
      });

      setBranding(response.data);
    } catch (generateError) {
      setError(
        generateError instanceof Error
          ? generateError.message
          : '브랜드 아이덴티티 생성에 실패했습니다.',
      );
    }

    setIsGenerating(false);
  };

  const handleSelectName = async (name: { korean: string; english: string; meaning: string }) => {
    try {
      await apiClient.patch(`/api/projects/${projectId}/branding`, { selectedName: name });
      setBranding((prev) => (prev ? { ...prev, selectedName: name } : prev));
    } catch (patchError) {
      setError(patchError instanceof Error ? patchError.message : '브랜드명 선택에 실패했습니다.');
    }
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Step 4 of 7</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">브랜딩</h1>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            제품의 브랜드 아이덴티티를 AI가 설계합니다. 이름, 톤, 컬러, 타이포 등을 한 번에
            생성합니다.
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
            <CardDescription>AI에 전달되는 제품 설명과 타겟 사용자입니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium">제품 요약</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{productSummary}</p>
            </div>
            <div>
              <p className="text-sm font-medium">타겟 사용자</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(spec?.targetUsers ?? ['1인 창업자', '프리랜서']).map((user) => (
                  <span
                    key={user}
                    className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground"
                  >
                    {user}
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
        ) : branding ? (
          <div className="space-y-6">
            {branding.brandNames.length > 0 ? (
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-xl">브랜드명 후보</CardTitle>
                  <CardDescription>원하는 이름을 클릭하여 선택합니다.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {branding.brandNames.map((name) => {
                      const isSelected =
                        branding.selectedName?.korean === name.korean &&
                        branding.selectedName?.english === name.english;

                      return (
                        <button
                          key={`${name.korean}-${name.english}`}
                          className={`rounded-xl border p-4 text-left transition-colors ${
                            isSelected
                              ? 'border-primary bg-primary/5 ring-1 ring-primary'
                              : 'border-border bg-card hover:border-primary/50'
                          }`}
                          onClick={() => handleSelectName(name)}
                          type="button"
                        >
                          <p className="text-base font-semibold text-card-foreground">
                            {name.korean}
                          </p>
                          <p className="mt-1 text-sm text-muted-foreground">{name.english}</p>
                          <p className="mt-2 text-xs leading-5 text-muted-foreground">
                            {name.meaning}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            ) : null}

            {branding.tagline ? (
              <Card className="border-emerald-200 bg-emerald-50">
                <CardHeader>
                  <CardTitle className="text-xl">태그라인</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg leading-8 text-emerald-950">{branding.tagline}</p>
                </CardContent>
              </Card>
            ) : null}

            <div className="grid gap-4 md:grid-cols-2">
              {branding.brandValues.length > 0 ? (
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">브랜드 가치</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {branding.brandValues.map((value) => (
                        <Badge key={value} variant="secondary">
                          {value}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ) : null}

              {branding.toneOfVoice.length > 0 ? (
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">톤앤매너</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {branding.toneOfVoice.map((tone) => (
                        <Badge key={tone} variant="outline">
                          {tone}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ) : null}
            </div>

            {branding.colorPalette ? (
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Palette className="h-4 w-4" />
                    컬러 팔레트
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-4">
                    {(
                      [
                        { key: 'primary', label: 'Primary' },
                        { key: 'secondary', label: 'Secondary' },
                        { key: 'accent', label: 'Accent' },
                        { key: 'background', label: 'Background' },
                        { key: 'text', label: 'Text' },
                      ] as const
                    ).map(({ key, label }) => (
                      <div key={key} className="flex flex-col items-center gap-2">
                        <div
                          className="h-12 w-12 rounded-full border border-border"
                          style={{
                            backgroundColor: branding.colorPalette?.[key] ?? '#ccc',
                          }}
                        />
                        <span className="text-xs text-muted-foreground">{label}</span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {branding.colorPalette?.[key] ?? ''}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : null}

            {branding.typography ? (
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg">타이포그래피</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {(
                      [
                        { key: 'heading', label: '제목' },
                        { key: 'body', label: '본문' },
                        { key: 'accent', label: '강조' },
                      ] as const
                    ).map(({ key, label }) => (
                      <div key={key} className="rounded-lg border border-border bg-card p-3">
                        <p className="text-xs text-muted-foreground">{label}</p>
                        <p className="mt-1 text-sm font-medium text-card-foreground">
                          {branding.typography?.[key] ?? ''}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ) : null}

            {branding.logoDirection ? (
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg">로고 방향</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-card-foreground">{branding.logoDirection}</p>
                </CardContent>
              </Card>
            ) : null}

            {branding.brandStory ? (
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg">브랜드 스토리</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-7 text-card-foreground">{branding.brandStory}</p>
                </CardContent>
              </Card>
            ) : null}
          </div>
        ) : (
          <Card className="border-dashed">
            <CardContent className="flex min-h-80 items-center justify-center text-center text-sm text-muted-foreground">
              AI 생성을 실행하면 브랜드 아이덴티티가 여기에 표시됩니다.
            </CardContent>
          </Card>
        )}
      </div>

      <div className="flex items-center justify-between">
        <Button asChild variant="outline">
          <Link href={`/project/${projectId}/planning`}>이전</Link>
        </Button>
        <Button asChild>
          <Link href={`/project/${projectId}/marketing`}>다음 단계</Link>
        </Button>
      </div>
    </section>
  );
}
