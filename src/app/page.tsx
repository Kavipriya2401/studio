'use client';

import { useState } from 'react';
import { BmiCalculator } from '@/components/bmi-calculator';
import { BmiResultDisplay } from '@/components/bmi-result-display';
import { BmiHistory } from '@/components/bmi-history';
import { type BmiHistoryEntry, type BmiResult } from '@/lib/types';
import { type InterpretBMIOutput } from '@/ai/flows/interpret-bmi';
import { Stethoscope } from 'lucide-react';

export default function Home() {
  const [latestResult, setLatestResult] = useState<BmiHistoryEntry | null>(null);
  const [history, setHistory] = useState<BmiHistoryEntry[]>([]);

  const handleBmiCalculated = (
    bmiResult: BmiResult,
    height: number,
    weight: number,
    healthData: string,
    fitnessLevels: string,
    aiResponse: InterpretBMIOutput | null
  ) => {
    const newEntry: BmiHistoryEntry = {
      id: new Date().toISOString(),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      bmi: bmiResult.bmi,
      category: bmiResult.category,
      height,
      weight,
      healthData,
      fitnessLevels,
      interpretation: aiResponse?.interpretation,
      recommendations: aiResponse?.recommendations,
    };
    setLatestResult(newEntry);
    setHistory(prevHistory => [newEntry, ...prevHistory]);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background font-body">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 shadow-sm">
        <h1 className="flex items-center gap-3 text-2xl font-semibold text-foreground font-headline">
          <Stethoscope className="h-7 w-7 text-primary" />
          <span>BMI Pal</span>
        </h1>
      </header>
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-8">
            <BmiCalculator onBmiCalculated={handleBmiCalculated} />
          </div>
          <div className="lg:col-span-3 space-y-8">
            {latestResult ? (
               <BmiResultDisplay result={latestResult} />
            ) : (
              <div className="flex items-center justify-center h-full rounded-lg border-2 border-dashed border-gray-300 bg-card p-12 text-center text-muted-foreground">
                Your BMI results will appear here.
              </div>
            )}
            <BmiHistory history={history} />
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-sm text-muted-foreground border-t bg-card">
        <p>&copy; {new Date().getFullYear()} BMI Pal. All rights reserved.</p>
      </footer>
    </div>
  );
}
