"use client";

import { useState, useTransition } from 'react';
import { getConversationStarter } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';
import { useI18n } from '@/context/i18n-context';

type AIConversationStarterProps = {
  question: string;
};

export function AIConversationStarter({ question }: AIConversationStarterProps) {
  const { t, language } = useI18n();
  const [isPending, startTransition] = useTransition();
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleClick = () => {
    startTransition(async () => {
      const result = await getConversationStarter(question, language);
      if (result.error) {
        setError(result.error);
        setSuggestion(null);
      } else {
        setSuggestion(result.suggestion);
        setError(null);
      }
    });
  };
  
  return (
    <Card className="w-full border-accent/20 bg-accent/10 backdrop-blur-sm shadow-lg shadow-accent/5 animate-in fade-in zoom-in-95 delay-200">
      <CardHeader className="flex-row items-center gap-3 space-y-0">
        <Sparkles className="w-6 h-6 text-accent" />
        <div className="flex flex-col">
            <CardTitle className="font-headline text-lg !text-accent">{t('keepConversationGoing')}</CardTitle>
            <CardDescription>{t('diveDeeper')}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {suggestion && (
          <div className="mt-2 p-4 bg-background/50 rounded-lg animate-in fade-in">
            <p className="italic text-foreground">"{suggestion}"</p>
          </div>
        )}
        {error && (
            <div className="mt-2 p-4 bg-destructive/10 text-destructive rounded-lg animate-in fade-in">
              <p>{error}</p>
            </div>
        )}
        {!suggestion && !error && (
          <Button onClick={handleClick} disabled={isPending} className="w-full mt-2" variant="outline">
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {t('thinking')}
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                {t('suggestFollowUp')}
              </>
            )}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
