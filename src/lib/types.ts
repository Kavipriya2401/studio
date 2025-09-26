export type BmiCategory = "Underweight" | "Normal weight" | "Overweight" | "Obese" | "Invalid input";

export interface BmiResult {
  bmi: number;
  category: BmiCategory;
}

export interface BmiHistoryEntry extends BmiResult {
  id: string;
  height: number;
  weight: number;
  date: string;
  healthData?: string;
  fitnessLevels?: string;
  interpretation?: string;
  recommendations?: string;
}
