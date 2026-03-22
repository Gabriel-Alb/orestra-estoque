import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

type MovementDay = {
  day: string;
  input: number;
  output: number;
};

@Component({
  selector: 'app-movement-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movement-chart.html',
})
export class MovementChartComponent {
  @Input() eyebrow = 'Movimentação semanal';
  @Input() title = 'Entradas x saídas';
  @Input() description = 'Comparativo da movimentação de estoque ao longo da semana.';
  @Input() inputLabel = 'Entradas';
  @Input() outputLabel = 'Saídas';
  @Input() days: MovementDay[] = [];

  hoveredDay: MovementDay | null = null;

  setHoveredDay(day: MovementDay | null): void {
    this.hoveredDay = day;
  }

  get maxValue(): number {
    const values = this.days.flatMap((day) => [day.input, day.output]);
    return Math.max(...values, 1);
  }

  getBarHeight(value: number): number {
    return (value / this.maxValue) * 100;
  }
}