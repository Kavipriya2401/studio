import { type BmiResult, type BmiCategory } from '@/lib/types';

/**
 * Calculates BMI and returns an object with the value and category.
 * @param {number} heightInCm - Height in centimeters.
 * @param {number} weightInKg - Weight in kilograms.
 * @returns {BmiResult} - Calculated BMI and its category.
 */
export function calculateBMI(heightInCm: number, weightInKg: number): BmiResult {
    if (!heightInCm || !weightInKg || heightInCm <= 0 || weightInKg <= 0) {
        return { bmi: 0, category: "Invalid input" };
    }

    const heightInMeters = heightInCm / 100;
    const bmi = parseFloat((weightInKg / (heightInMeters * heightInMeters)).toFixed(1));

    let category: BmiCategory;
    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = "Normal weight";
    } else if (bmi >= 25 && bmi <= 29.9) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    return { bmi: bmi, category: category };
}
