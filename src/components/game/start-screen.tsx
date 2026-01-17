"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Heart } from 'lucide-react';
import { useI18n } from '@/context/i18n-context';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

type StartScreenProps = {
  onStart: (partnerOne: string, partnerTwo: string) => void;
};

export function StartScreen({ onStart }: StartScreenProps) {
  const { t, setLanguage, language } = useI18n();
  const [partnerOne, setPartnerOne] = useState('');
  const [partnerTwo, setPartnerTwo] = useState('');

  const handleStart = () => {
    onStart(partnerOne.trim() || t('partner1'), partnerTwo.trim() || t('partner2'));
  };

  return (
    <Card className="w-full border-primary/20 bg-card/80 backdrop-blur-sm shadow-xl shadow-primary/10 animate-in fade-in zoom-in-95">
      <CardHeader className="text-center items-center">
        <Heart className="w-12 h-12 text-primary" />
        <CardTitle className="font-headline text-3xl text-primary">{t('title')}</CardTitle>
        <CardDescription className="text-muted-foreground">{t('description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="partnerOne">{t('partner1Name')}</Label>
          <Input id="partnerOne" placeholder={t('enterName')} value={partnerOne} onChange={(e) => setPartnerOne(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="partnerTwo">{t('partner2Name')}</Label>
          <Input id="partnerTwo" placeholder={t('enterName')} value={partnerTwo} onChange={(e) => setPartnerTwo(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label>{t('language')}</Label>
          <RadioGroup defaultValue={language} onValueChange={(value) => setLanguage(value as 'en' | 'ar')} className="flex gap-4">
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <RadioGroupItem value="en" id="en" />
              <Label htmlFor="en">{t('english')}</Label>
            </div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <RadioGroupItem value="ar" id="ar" />
              <Label htmlFor="ar">{t('arabic')}</Label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleStart} className="w-full" size="lg">
          {t('startJourney')}
          <Heart className="ml-2 rtl:mr-2 rtl:ml-0 fill-current" />
        </Button>
      </CardFooter>
    </Card>
  );
}
