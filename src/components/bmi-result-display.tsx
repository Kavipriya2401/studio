import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { type BmiHistoryEntry } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { HeartPulse, Dumbbell, Zap } from 'lucide-react';
import { getCategoryStyle } from '@/lib/style-utils';


interface BmiResultDisplayProps {
  result: BmiHistoryEntry;
}

export function BmiResultDisplay({ result }: BmiResultDisplayProps) {

  // Normalize BMI to a 0-100 scale for positioning, clamping to avoid overflow
  const getBmiPosition = (bmi: number) => {
    const minBmi = 15, maxBmi = 40;
    if (bmi <= minBmi) return 0;
    if (bmi >= maxBmi) return 100;
    return ((bmi - minBmi) / (maxBmi - minBmi)) * 100;
  };

  const bmiPosition = getBmiPosition(result.bmi);

  const bmiRanges = [
    { name: 'Underweight', width: (18.5 - 15) / 25 * 100, color: 'bg-info' },
    { name: 'Normal', width: (25 - 18.5) / 25 * 100, color: 'bg-success' },
    { name: 'Overweight', width: (30 - 25) / 25 * 100, color: 'bg-warning' },
    { name: 'Obese', width: (40 - 30) / 25 * 100, color: 'bg-destructive' },
  ];

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle>Your Latest Result</CardTitle>
        <CardDescription>Calculated on {result.date}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-around gap-4 rounded-lg bg-muted/50 p-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">BMI</p>
            <p className="text-5xl font-bold text-primary">{result.bmi.toFixed(1)}</p>
          </div>
          <div className="text-center">
             <p className="text-sm text-muted-foreground">Category</p>
             <Badge variant="default" className={cn('text-base border', getCategoryStyle(result.category))}>{result.category}</Badge>
          </div>
        </div>

        <div>
            <div className="relative h-2 w-full rounded-full">
                <div className="flex h-full w-full rounded-full overflow-hidden">
                    {bmiRanges.map(range => (
                      <div key={range.name} style={{ width: `${range.width}%`}} className={range.color} />
                    ))}
                </div>
                <div className="absolute top-1/2 -translate-y-1/2" style={{ left: `calc(${bmiPosition}% - 8px)` }}>
                    <div className="h-4 w-4 rounded-full bg-card border-2 border-accent shadow-md" aria-label={`Your BMI is ${result.bmi}`}>
                        <span className="sr-only">Your BMI is {result.bmi}</span>
                    </div>
                </div>
            </div>
            <div className="mt-2 flex text-xs text-muted-foreground">
                <span className="flex-1 text-left">18.5</span>
                <span className="flex-1 text-center">25</span>
                <span className="flex-1 text-right">30</span>
            </div>
        </div>

        {result.interpretation && result.recommendations && (
          <div className="space-y-4">
            <Separator />
            <div className="space-y-4 rounded-lg border border-primary/20 bg-card p-4">
                <h3 className="flex items-center text-lg font-semibold text-accent"><Zap className="mr-2 h-5 w-5"/> AI-Powered Insights</h3>
                <div className="space-y-4 pl-2">
                    <div>
                        <h4 className="flex items-center font-medium text-foreground mb-1"><HeartPulse className="mr-2 h-4 w-4 text-primary"/> Interpretation</h4>
                        <p className="text-sm text-muted-foreground">{result.interpretation}</p>
                    </div>
                    <div>
                        <h4 className="flex items-center font-medium text-foreground mb-1"><Dumbbell className="mr-2 h-4 w-4 text-primary"/> Recommendations</h4>
                        <p className="text-sm text-muted-foreground">{result.recommendations}</p>
                    </div>
                </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
