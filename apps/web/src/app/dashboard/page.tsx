'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { apiClient } from '@/lib/api-client';
import type { Project } from '@service-god/core';
import { Loader2, MoreHorizontal, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

function getStatusBadgeClass(status: Project['status']) {
  switch (status) {
    case 'draft':
      return 'border-border/80 bg-secondary text-secondary-foreground';
    case 'brainstorm':
      return 'bg-primary/10 text-primary';
    case 'planning':
      return 'bg-accent/10 text-accent';
    case 'branding':
      return 'border-border/80 bg-card/80 text-card-foreground';
    case 'complete':
      return 'bg-accent/10 text-accent';
    default:
      return 'bg-accent/10 text-accent';
  }
}

function formatStatus(status: Project['status']) {
  switch (status) {
    case 'draft':
      return '초안';
    case 'brainstorm':
      return '브레인스토밍';
    case 'planning':
      return '서비스 기획';
    case 'branding':
      return '브랜딩';
    case 'product':
      return '제품 정의';
    case 'marketing':
      return '마케팅';
    case 'pricing':
      return '가격 설계';
    case 'export':
      return '문서 내보내기';
    case 'complete':
      return '완료';
    default:
      return status;
  }
}

function ProjectCard({ project }: { project: Project }) {
  const router = useRouter();

  return (
    <Card
      className="cursor-pointer border-border/80 transition-colors hover:border-primary/50 hover:bg-card/95"
      onClick={() => router.push(`/project/${project.id}`)}
    >
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="line-clamp-1 text-lg">{project.title}</CardTitle>
          <button
            aria-label="프로젝트 메뉴"
            className="text-muted-foreground transition-colors hover:text-foreground"
            type="button"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
        <Badge className={getStatusBadgeClass(project.status)} variant="secondary">
          {formatStatus(project.status)}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-2">
        <CardDescription className="line-clamp-2 min-h-10">
          {project.description || '설명이 아직 없습니다.'}
        </CardDescription>
        <p className="text-xs text-muted-foreground">
          최근 수정: {new Date(project.updatedAt).toLocaleDateString('ko-KR')}
        </p>
      </CardContent>
    </Card>
  );
}

function CreateProjectDialog({ onCreated }: { onCreated: (project: Project) => void }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async () => {
    if (!title.trim()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const project = await apiClient.post<Project>('/api/projects', {
        title: title.trim(),
        description: description.trim() || null,
      });

      onCreated(project);
      setOpen(false);
      setTitle('');
      setDescription('');
      router.push(`/project/${project.id}/brainstorm`);
    } catch {
      setError('서버에 연결할 수 없습니다. 잠시 후 다시 시도해주세요.');
      setIsSubmitting(false);
      return;
    }
    setIsSubmitting(false);
  };

  return (
    <Dialog
      onOpenChange={(newOpen) => {
        setOpen(newOpen);
        if (!newOpen) {
          setError('');
        }
      }}
      open={open}
    >
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-1 h-4 w-4" />새 프로젝트
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>새 프로젝트 만들기</DialogTitle>
          <DialogDescription>프로젝트 이름과 설명을 입력하세요.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <Input
            maxLength={100}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="프로젝트명"
            value={title}
          />
          <Textarea
            maxLength={300}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="설명 (선택)"
            value={description}
          />
          {error ? (
            <p className="rounded-lg border border-destructive/25 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          ) : null}
        </div>
        <DialogFooter>
          <Button onClick={handleCreate} disabled={isSubmitting || !title.trim()}>
            {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            만들기
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function EmptyState({ onCreated }: { onCreated: (project: Project) => void }) {
  return (
    <Card className="border-dashed border-border/80 bg-card/70">
      <CardHeader>
        <CardTitle>아직 프로젝트가 없습니다</CardTitle>
        <CardDescription>새 프로젝트를 만들어 첫 브레인스토밍을 시작해보세요.</CardDescription>
      </CardHeader>
      <CardContent>
        <CreateProjectDialog onCreated={onCreated} />
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await apiClient.get<Project[]>('/api/projects');
        setProjects(response);
      } catch {
        setProjects([]);
      }
      setIsLoading(false);
    };

    void loadProjects();
  }, []);

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">내 프로젝트</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            아이디어를 실행 가능한 제품으로 발전시키세요.
          </p>
        </div>
        <CreateProjectDialog onCreated={(project) => setProjects((prev) => [project, ...prev])} />
      </div>

      {isLoading ? (
        <div className="flex h-40 items-center justify-center text-muted-foreground">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 불러오는 중...
        </div>
      ) : null}

      {!isLoading && projects.length === 0 ? (
        <EmptyState onCreated={(project) => setProjects((prev) => [project, ...prev])} />
      ) : null}

      {!isLoading && projects.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
