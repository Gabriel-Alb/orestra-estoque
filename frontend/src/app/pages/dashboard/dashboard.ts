import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header';
import { CategoryCardComponent } from '../../components/category-card/category-card';
import { StatCardComponent } from '../../components/stat-card/stat-card';
import { MovementChartComponent } from '../../components/movement-chart/movement-chart';

type StatItem = {
  label: string;
  value: string;
  helper: string;
  variation: string;
  positive: boolean;
};

type CategoryItem = {
  name: string;
  share: number;
  value: string;
};

type MovementDay = {
  day: string;
  input: number;
  output: number;
};

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    CategoryCardComponent,
    StatCardComponent,
    MovementChartComponent,
  ],
  templateUrl: './dashboard.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  readonly stats: StatItem[] = [
    {
      label: 'Total de produtos',
      value: '1.284',
      helper: 'Itens cadastrados no sistema',
      variation: '+8,4% este mês',
      positive: true,
    },
    {
      label: 'Baixo estoque',
      value: '18',
      helper: 'Produtos com atenção imediata',
      variation: '-3 itens hoje',
      positive: true,
    },
    {
      label: 'Entradas hoje',
      value: '92',
      helper: 'Reposições e recebimentos',
      variation: '+12 desde ontem',
      positive: true,
    },
    {
      label: 'Saídas hoje',
      value: '147',
      helper: 'Itens vendidos ou baixados',
      variation: '+6,1% no fluxo',
      positive: true,
    },
  ];

  readonly weeklyMovement: MovementDay[] = [
    { day: 'Seg', input: 68, output: 54 },
    { day: 'Ter', input: 74, output: 61 },
    { day: 'Qua', input: 58, output: 72 },
    { day: 'Qui', input: 82, output: 69 },
    { day: 'Sex', input: 91, output: 84 },
    { day: 'Sáb', input: 66, output: 79 },
    { day: 'Dom', input: 40, output: 35 },
  ];

  readonly categories: CategoryItem[] = [
    { name: 'Mercearia', share: 38, value: '488 itens' },
    { name: 'Bebidas', share: 24, value: '308 itens' },
    { name: 'Limpeza', share: 21, value: '270 itens' },
    { name: 'Hortifruti', share: 17, value: '218 itens' },
  ];
}