import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { type BmiHistoryEntry } from '@/lib/types';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import { getCategoryStyle } from '@/lib/style-utils';

interface BmiHistoryProps {
  history: BmiHistoryEntry[];
}

export function BmiHistory({ history }: BmiHistoryProps) {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>BMI History</CardTitle>
        <CardDescription>View your past BMI calculations.</CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">BMI</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Weight (kg)</TableHead>
                <TableHead className="text-right">Height (cm)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.length > 0 ? (
                history.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell>{entry.date}</TableCell>
                    <TableCell className="text-right font-medium">{entry.bmi.toFixed(1)}</TableCell>
                    <TableCell>
                      <Badge variant="default" className={cn('text-xs border', getCategoryStyle(entry.category))}>
                        {entry.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">{entry.weight}</TableCell>
                    <TableCell className="text-right">{entry.height}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No history yet. Calculate your BMI to get started.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
