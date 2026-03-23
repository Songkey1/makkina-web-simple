'use client';

import { apiClient } from '@/lib/api-client';
import { CheckCircle, Loader2, MessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';

export function FeedbackButton() {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!submitted) {
      return;
    }

    const timer = window.setTimeout(() => {
      setOpen(false);
      setFeedback('');
      setSubmitted(false);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [submitted]);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (!nextOpen) {
      setFeedback('');
      setSubmitted(false);
      setError('');
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError('');

    try {
      await apiClient.post('/api/feedback', {
        message: feedback.trim(),
        page: typeof window !== 'undefined' ? window.location.pathname : undefined,
      });
      setSubmitted(true);
    } catch {
      setError('전송에 실패했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          className="fixed bottom-6 right-6 z-50 rounded-full shadow-xl shadow-black/10 dark:shadow-black/35"
          variant="default"
        >
          <MessageSquare className="h-4 w-4" />
          피드백
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>피드백 보내기</DialogTitle>
          <DialogDescription>마키나를 더 좋게 만들 수 있도록 의견을 보내주세요.</DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="flex items-center gap-3 rounded-xl border border-border/80 bg-muted/65 px-4 py-5 text-sm font-medium text-foreground">
            <CheckCircle className="h-5 w-5 text-primary" />
            감사합니다! 소중한 의견을 받았습니다.
          </div>
        ) : (
          <>
            <Textarea
              placeholder="어떤 점이 불편하셨나요? 어떤 기능이 있으면 좋겠나요?"
              rows={4}
              value={feedback}
              onChange={(event) => setFeedback(event.target.value)}
            />
            {error ? (
              <p className="rounded-lg border border-destructive/25 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}
            <DialogFooter>
              <Button disabled={feedback.trim() === '' || isSubmitting} onClick={handleSubmit}>
                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                보내기
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
