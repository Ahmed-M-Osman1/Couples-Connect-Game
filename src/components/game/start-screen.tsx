"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Heart } from 'lucide-react';

type StartScreenProps = {
  onStart: (partnerOne: string, partnerTwo: string) => void;
};

export function StartScreen({ onStart }: StartScreenProps) {
  const [partnerOne, setPartnerOne] = useState('');
  const [partnerTwo, setPartnerTwo] = useState('');

  const handleStart = () => {
    onStart(partnerOne.trim() || 'Partner 1', partnerTwo.trim() || 'Partner 2');
  };

  return (
    <Card className="w-full border-primary/20 bg-card/80 backdrop-blur-sm shadow-xl shadow-primary/10 animate-in fade-in zoom-in-95">
      <CardHeader className="text-center items-center">
        <Heart className="w-12 h-12 text-primary" />
        <CardTitle className="font-headline text-3xl text-primary">Couples Connect</CardTitle>
        <CardDescription className="text-muted-foreground">Rediscover each other, one question at a time.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="partnerOne">Partner 1 Name</Label>
          <Input id="partnerOne" placeholder="Enter name" value={partnerOne} onChange={(e) => setPartnerOne(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="partnerTwo">Partner 2 Name</Label>
          <Input id="partnerTwo" placeholder="Enter name" value={partnerTwo} onChange={(e) => setPartnerTwo(e.target.value)} />
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleStart} className="w-full" size="lg">
          Start the Journey
          <Heart className="ml-2 fill-current" />
        </Button>
      </CardFooter>
    </Card>
  );
}
