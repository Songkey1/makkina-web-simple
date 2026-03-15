'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { apiClient } from '@/lib/api-client';
import type {
  BrainstormEntry,
  BrandIdentity,
  MarketingAsset,
  PricingPlan,
  ProductSpec,
  Project,
} from '@service-god/core';
import { Check, Copy, Download, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import {
  type ExportSection,
  buildExportSections,
  extractBrandingResult,
  extractMarketingResult,
  extractPricingResult,
  extractSpecResult,
  renderExportContent,
} from '../wizard-data';

type ClientExportFormat = 'markdown' | 'json' | 'html';

const FORMAT_OPTIONS: Array<{ value: ClientExportFormat; label: string; description: string }> = [
  { value: 'markdown', label: 'Markdown', description: '문서 공유용 기본 형식' },
  { value: 'json', label: 'JSON', description: '후속 가공 및 자동화용' },
  { value: 'html', label: 'HTML', description: '브라우저 미리보기용' },
];

export default function ExportPage() {
  const { id: projectId } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [brainstormEntries, setBrainstormEntries] = useState<BrainstormEntry[]>([]);
  const [productSpec, setProductSpec] = useState<ProductSpec | null>(null);
  const [brandIdentity, setBrandIdentity] = useState<BrandIdentity | null>(null);
  const [marketingAssets, setMarketingAssets] = useState<MarketingAsset[]>([]);
  const [pricingPlan, setPricingPlan] = useState<PricingPlan | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<ClientExportFormat>('markdown');
  const [generatedContent, setGeneratedContent] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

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
        setMarketingAssets(loadedAssets);

        try {
          const [loadedSpec, loadedBranding, loadedPricing] = await Promise.all([
            apiClient.get<ProductSpec>(`/api/projects/${projectId}/spec`),
            apiClient.get<BrandIdentity>(`/api/projects/${projectId}/branding`),
            apiClient.get<PricingPlan>(`/api/projects/${projectId}/pricing`),
          ]);

          setProductSpec(loadedSpec);
          setBrandIdentity(loadedBranding);
          setPricingPlan(loadedPricing);
        } catch {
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
            setBrandIdentity(loadedBranding);
          } catch {
            setBrandIdentity(null);
          }

          try {
            const loadedPricing = await apiClient.get<PricingPlan>(
              `/api/projects/${projectId}/pricing`,
            );
            setPricingPlan(loadedPricing);
          } catch {
            setPricingPlan(null);
          }
        }
      } catch (loadError) {
        setError(
          loadError instanceof Error ? loadError.message : '내보내기 데이터를 불러오지 못했습니다.',
        );
      }

      setIsLoading(false);
    };

    void loadData();
  }, [projectId]);

  const sections = useMemo<ExportSection[]>(() => {
    return buildExportSections({
      project,
      brainstormEntries,
      spec: extractSpecResult(productSpec),
      branding: extractBrandingResult(brandIdentity),
      marketing: extractMarketingResult(marketingAssets),
      pricing: extractPricingResult(pricingPlan),
    });
  }, [brainstormEntries, brandIdentity, marketingAssets, pricingPlan, productSpec, project]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const content = renderExportContent(
        selectedFormat,
        project?.title ?? '마키나 프로젝트',
        sections,
      );
      setGeneratedContent(content);
      setIsCopied(false);
    } catch (generateError) {
      setError(
        generateError instanceof Error ? generateError.message : '문서 생성에 실패했습니다.',
      );
    }

    setIsGenerating(false);
  };

  const handleCopy = async () => {
    if (!generatedContent) {
      return;
    }

    try {
      await navigator.clipboard.writeText(generatedContent);
      setIsCopied(true);
    } catch {
      setError('클립보드 복사에 실패했습니다.');
    }
  };

  const handleDownload = () => {
    if (!generatedContent) {
      return;
    }

    const blob = new Blob([generatedContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    const extension =
      selectedFormat === 'markdown' ? 'md' : selectedFormat === 'json' ? 'json' : 'html';

    anchor.href = url;
    anchor.download = `${project?.title ?? 'service-god-project'}.${extension}`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-8">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Step 7 of 7</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">문서 내보내기</h1>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
          지금까지 생성한 결과를 하나의 문서로 묶고 원하는 형식으로 복사하거나 다운로드합니다.
        </p>
      </div>

      {error ? (
        <Card className="border-rose-200 bg-rose-50 text-rose-700">
          <CardContent className="p-4 text-sm">{error}</CardContent>
        </Card>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
        <div className="space-y-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-xl">형식 선택</CardTitle>
              <CardDescription>출력 포맷은 미리보기와 다운로드 형식에 반영됩니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {FORMAT_OPTIONS.map((option) => (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                    selectedFormat === option.value
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-border bg-card'
                  }`}
                >
                  <input
                    checked={selectedFormat === option.value}
                    className="mt-1"
                    name="format"
                    onChange={() => setSelectedFormat(option.value)}
                    type="radio"
                    value={option.value}
                  />
                  <div>
                    <p className="text-sm font-medium">{option.label}</p>
                    <p
                      className={`mt-1 text-xs ${
                        selectedFormat === option.value
                          ? 'text-muted-foreground'
                          : 'text-muted-foreground'
                      }`}
                    >
                      {option.description}
                    </p>
                  </div>
                </label>
              ))}
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-xl">포함 섹션</CardTitle>
              <CardDescription>현재 프로젝트 데이터에서 조합된 섹션입니다.</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex items-center text-sm text-muted-foreground">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 불러오는 중...
                </div>
              ) : (
                <ul className="space-y-2 text-sm text-card-foreground">
                  {sections.map((section) => (
                    <li key={section.title}>- {section.title}</li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <Button disabled={isGenerating || isLoading} onClick={handleGenerate}>
            {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            문서 생성
          </Button>
        </div>

        <Card className="border-border">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-xl">생성 결과</CardTitle>
              <CardDescription>실제 API 호출 후 생성된 문서를 미리 보여줍니다.</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button disabled={!generatedContent} onClick={handleCopy} size="sm" variant="outline">
                {isCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                복사
              </Button>
              <Button
                disabled={!generatedContent}
                onClick={handleDownload}
                size="sm"
                variant="outline"
              >
                <Download className="h-4 w-4" /> 다운로드
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <textarea
              className="min-h-[520px] w-full resize-none rounded-xl border border-border bg-foreground p-4 font-mono text-xs leading-6 text-background"
              readOnly
              value={generatedContent || '문서를 생성하면 결과가 여기에 표시됩니다.'}
            />
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-start">
        <Button asChild variant="outline">
          <Link href={`/project/${projectId}/pricing`}>이전</Link>
        </Button>
      </div>
    </section>
  );
}
