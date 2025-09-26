import { type BmiCategory } from '@/lib/types';

export const getCategoryStyle = (category: BmiCategory) => {
    switch (category) {
        case 'Underweight':
            return 'bg-info text-info-foreground hover:bg-info/90 border-info/50';
        case 'Normal weight':
            return 'bg-success text-success-foreground hover:bg-success/90 border-success/50';
        case 'Overweight':
            return 'bg-warning text-warning-foreground hover:bg-warning/90 border-warning/50';
        case 'Obese':
            return 'bg-destructive text-destructive-foreground hover:bg-destructive/90 border-destructive/50';
        default:
            return 'bg-muted text-muted-foreground hover:bg-muted/90 border-border';
    }
};
