'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { calculateBMI } from '@/lib/bmi';
import { interpretBMI, type InterpretBMIOutput } from '@/ai/flows/interpret-bmi';
import { type BmiResult } from '@/lib/types';
import { Loader2 } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

const formSchema = z.object({
  height: z.coerce.number().positive('Height must be a positive number.'),
  weight: z.coerce.number().positive('Weight must be a positive number.'),
  healthData: z.string().optional(),
  fitnessLevels: z.string().optional(),
});

type BmiFormValues = z.infer<typeof formSchema>;

interface BmiCalculatorProps {
  onBmiCalculated: (
    bmiResult: BmiResult,
    height: number,
    weight: number,
    healthData: string,
    fitnessLevels: string,
    aiResponse: InterpretBMIOutput | null
  ) => void;
}

export function BmiCalculator({ onBmiCalculated }: BmiCalculatorProps) {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<BmiFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      height: undefined,
      weight: undefined,
      healthData: 'e.g., 30-year-old male, office worker, no major health issues.',
      fitnessLevels: 'e.g., Walks 3 times a week, occasional jogging.',
    },
  });

  async function onSubmit(data: BmiFormValues) {
    setIsLoading(true);
    const bmiResult = calculateBMI(data.height, data.weight);

    let aiResponse: InterpretBMIOutput | null = null;
    if (bmiResult.category !== 'Invalid input' && data.healthData && data.fitnessLevels) {
      try {
        aiResponse = await interpretBMI({
          bmi: bmiResult.bmi,
          category: bmiResult.category,
          healthData: data.healthData,
          fitnessLevels: data.fitnessLevels,
        });
      } catch (error) {
        console.error('AI interpretation failed:', error);
      }
    }

    onBmiCalculated(
      bmiResult,
      data.height,
      data.weight,
      data.healthData || '',
      data.fitnessLevels || '',
      aiResponse
    );
    setIsLoading(false);
    form.reset({
      ...data,
      height: undefined,
      weight: undefined,
    });
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle>BMI Calculator</CardTitle>
        <CardDescription>Enter your details to calculate your BMI and get AI-powered health insights.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="height"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Height (cm)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 175" {...field} value={field.value ?? ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="weight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Weight (kg)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 70" {...field} value={field.value ?? ""} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-sm font-medium text-accent hover:no-underline">
                  Add Info for AI Insights (Optional)
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <FormField
                    control={form.control}
                    name="healthData"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Health Profile</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe your age, gender, activity level, and any health conditions."
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="fitnessLevels"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Fitness Habits</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Describe your exercise routine and fitness levels."
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Calculate & Analyze
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
