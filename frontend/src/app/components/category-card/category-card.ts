import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

type CategoryItem = {
  name: string;
  share: number;
  value: string;
};

@Component({
  selector: 'app-category-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-card.html',
})
export class CategoryCardComponent {
  @Input() eyebrow = 'Distribuição';
  @Input() title = 'Estoque por categoria';
  @Input() categories: CategoryItem[] = [];
}