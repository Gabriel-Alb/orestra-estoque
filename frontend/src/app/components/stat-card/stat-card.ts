import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stat-card.html',
})
export class StatCardComponent {
  @Input() label = '';
  @Input() value = '';
  @Input() helper = '';
  @Input() variation = '';
  @Input() positive = true;
}