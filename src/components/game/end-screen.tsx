"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, PartyPopper } from 'lucide-react';
import { useI18n } from '@/context/i18n-context';

type EndScreenProps = {
  onRestart: () => void;
};

export function EndScreen({ onRestart }: EndScreenProps) {
  const { t } = useI18n();
  return (
    <Card className="w-full text-center border-primary/20 bg-card/80 backdrop-blur-sm shadow-xl shadow-primary/10 animate-in fade-in zoom-in-95">
      <CardHeader className="items-center">
        <PartyPopper className="w-12 h-12 text-accent" />
        <CardTitle className="font-headline text-3xl text-primary mt-4">{t('congratulations')}</CardTitle>
        <CardDescription className="text-lg text-muted-foreground mt-2">{t('completedJourney')}</CardDescription>
      </CardHeader>
      <CardContent>
        <p>{t('hopeLearned')}</p>
      </CardContent>
      <CardFooter>
        <Button onClick={onRestart} className="w-full" size="lg">
          {t('playAgain')}
          <Heart className="ml-2 fill-current" />
        </Button>
      </CardFooter>
    </Card>
  );
}
