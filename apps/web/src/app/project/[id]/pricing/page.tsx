'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { apiClient } from '@/lib/api-client';
import type { BrainstormEntry, PricingPlan, ProductSpec, Project } from '@service-god/core';
import { Loader2, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  type PricingResult,
  deriveSummary,
  deriveTargetMarket,
  extractPricingResult,
  extractSpecResult,
} from '../wizard-data';

export default function PricingPage() {
  const { id: projectId } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [brainstormEntries, setBrainstormEntries] = useState<BrainstormEntry[]>([]);
  const [productSpec, setProductSpec] = useState<ProductSpec | null>(null);
  const [pricing, setPricing] = useState<PricingResult['pricing'] | null>(null);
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
          const [loadedSpec, loadedPricing] = await Promise.all([
            apiClient.get<ProductSpec>(`/api/projects/${projectId}/spec`),
            apiClient.get<PricingPlan>(`/api/projects/${projectId}/pricing`),
          ]);

          setProductSpec(loadedSpec);
          setPricing(extractPricingResult(loadedPricing));
        } catch {
          try {
            const loadedSpec = await apiClient.get<ProductSpec>(`/api/projects/${projectId}/spec`);
            setProductSpec(loadedSpec);
          } catch {
            setProductSpec(null);
          }

          setPricing(null);
        }
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : '가격 설계 데이터를 불러오지 못했습니다.',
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
  const targetMarket = useMemo(
    () => deriveTargetMarket(brainstormEntries, spec),
    [brainstormEntries, spec],
  );

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await apiClient.post<{ success: boolean; data: PricingResult }>(
        `/api/projects/${projectId}/pricing/generate`,
        {
          productSummary,
          targetMarket,
        },
      );

      setPricing(response.data.pricing);

      await apiClient.post<PricingPlan>(`/api/projects/${projectId}/pricing`, {
        model: 'subscription',
        tiers: response.data.pricing.recommendedTiers.map((tier, index) => ({
          name: tier.name,
          price: tier.monthlyPrice,
          features: tier.features,
          isPopular: index === 1,
        })),
        rationale: response.data.pricing.rationale.join('\n'),
      });
    } catch (generateError) {
      setError(
        generateError instanceof Error ? generateError.message : '가격 설계 생성에 실패했습니다.',
      );
    }

    setIsGenerating(false);
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-8">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Step 5 of 6</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">가격 설계</h1>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            제품 가치와 타겟 시장을 기준으로 초반 SaaS 가격 구조를 제안합니다.
          </p>
        </div>
        <Button disabled={isGenerating || isLoading} onClick={handleGenerate}>
          {isGenerating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          AI 가격 제안
        </Button>
      </div>

      {error ? (
        <Card className="border-rose-200 bg-rose-50 text-rose-700">
          <CardContent className="p-4 text-sm">{error}</CardContent>
        </Card>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-xl">가격 산정 입력</CardTitle>
            <CardDescription>
              현재 제품 요약과 타겟 시장을 기준으로 제안을 만듭니다.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div>
              <p className="font-medium">제품 요약</p>
              <p className="mt-2 leading-6 text-muted-foreground">{productSummary}</p>
            </div>
            <div>
              <p className="font-medium">타겟 시장</p>
              <p className="mt-2 leading-6 text-muted-foreground">{targetMarket}</p>
            </div>
          </CardContent>
        </Card>

        {isLoading ? (
          <Card className="border-slate-200">
            <CardContent className="flex min-h-80 items-center justify-center text-sm text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 불러오는 중...
            </CardContent>
          </Card>
        ) : pricing ? (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              {pricing.recommendedTiers.map((tier) => (
                <Card key={tier.name} className="border-slate-200">
                  <CardHeader>
                    <CardTitle className="text-xl">{tier.name}</CardTitle>
                    <CardDescription>
                      월 {tier.monthlyPrice.toLocaleString('ko-KR')}원
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm leading-6 text-slate-700">
                      {tier.features.map((feature) => (
                        <li key={feature}>- {feature}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-slate-200 bg-slate-50">
              <CardHeader>
                <CardTitle className="text-xl">제안 근거</CardTitle>
              </CardHeader>
              <CardContent>
                {pricing.rationale.length === 0 ? (
                  <p className="text-sm text-muted-foreground">아직 근거가 없습니다.</p>
                ) : (
                  <ul className="space-y-2 text-sm leading-6 text-slate-700">
                    {pricing.rationale.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card className="border-dashed">
            <CardContent className="flex min-h-80 items-center justify-center text-center text-sm text-muted-foreground">
              AI 가격 제안을 실행하면 추천 티어와 근거가 여기에 표시됩니다.
            </CardContent>
          </Card>
        )}
      </div>

      <div className="flex items-center justify-between">
        <Button asChild variant="outline">
          <Link href={`/project/${projectId}/marketing`}>이전</Link>
        </Button>
        <Button asChild>
          <Link href={`/project/${projectId}/export`}>다음 단계</Link>
        </Button>
      </div>
    </section>
  );
}
