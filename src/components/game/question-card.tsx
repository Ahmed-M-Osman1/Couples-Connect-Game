"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Heart, CheckCircle2 } from 'lucide-react';
import { AIConversationStarter } from './ai-conversation-starter';
import { useI18n } from '@/context/i18n-context';

type QuestionCardProps = {
  level: number;
  questionNumber: number;
  totalQuestions: number;
  questionText: string;
  partners: { one: string; two: string };
  partnerAnswers: { one: boolean; two: boolean };
  onSelectAnswer: (partner: 'one' | 'two') => void;
  onNextQuestion: () => void;
};

export function QuestionCard({
  level,
  questionNumber,
  totalQuestions,
  questionText,
  partners,
  partnerAnswers,
  onSelectAnswer,
  onNextQuestion,
}: QuestionCardProps) {
  const { t } = useI18n();
  const bothAnswered = partnerAnswers.one && partnerAnswers.two;

  return (
    <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-10 duration-500">
      <Card className="w-full border-primary/20 bg-card/80 backdrop-blur-sm shadow-xl shadow-primary/10">
        <CardHeader>
          <CardDescription className="text-center text-accent font-semibold">
            {t('level')} {level} – {t('questionOf')} {questionNumber} {t('of')} {totalQuestions}
          </CardDescription>
          <CardTitle className="font-headline text-center !text-2xl pt-4 leading-relaxed">
            {questionText}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4 pt-4">
          <p className="text-sm text-muted-foreground">{t('tapWhenAnswered')}</p>
          <div className="grid grid-cols-2 gap-4 w-full">
            <Button
              variant={partnerAnswers.one ? 'default' : 'outline'}
              className={cn(
                "h-20 text-lg transition-all duration-300 transform",
                partnerAnswers.one && "bg-accent hover:bg-accent/90 scale-105"
              )}
              onClick={() => onSelectAnswer('one')}
            >
              {partnerAnswers.one ? <CheckCircle2 className="mr-2" /> : <Heart className="mr-2" />}
              {partners.one}
            </Button>
            <Button
              variant={partnerAnswers.two ? 'default' : 'outline'}
              className={cn(
                "h-20 text-lg transition-all duration-300 transform",
                partnerAnswers.two && "bg-accent hover:bg-accent/90 scale-105"
              )}
              onClick={() => onSelectAnswer('two')}
            >
              {partnerAnswers.two ? <CheckCircle2 className="mr-2" /> : <Heart className="mr-2" />}
              {partners.two}
            </Button>
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={onNextQuestion} disabled={!bothAnswered} className="w-full" size="lg">
            {t('nextQuestion')}
          </Button>
        </CardFooter>
      </Card>
      
      {bothAnswered && (
         <AIConversationStarter question={questionText} />
      )}
    </div>
  );
}
