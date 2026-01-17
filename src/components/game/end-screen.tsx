"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, PartyPopper } from 'lucide-react';

type EndScreenProps = {
  onRestart: () => void;
};

export function EndScreen({ onRestart }: EndScreenProps) {
  return (
    <Card className="w-full text-center border-primary/20 bg-card/80 backdrop-blur-sm shadow-xl shadow-primary/10 animate-in fade-in zoom-in-95">
      <CardHeader className="items-center">
        <PartyPopper className="w-12 h-12 text-accent" />
        <CardTitle className="font-headline text-3xl text-primary mt-4">Congratulations!</CardTitle>
        <CardDescription className="text-lg text-muted-foreground mt-2">You’ve completed the journey together ❤️</CardDescription>
      </CardHeader>
      <CardContent>
        <p>We hope you've learned something new and grown even closer. Keep the conversation going!</p>
      </CardContent>
      <CardFooter>
        <Button onClick={onRestart} className="w-full" size="lg">
          Play Again
          <Heart className="ml-2 fill-current" />
        </Button>
      </CardFooter>
    </Card>
  );
}
