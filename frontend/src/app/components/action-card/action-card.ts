import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

type ActionCardVariant = 'primary' | 'neutral';

@Component({
  selector: 'app-action-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './action-card.html',
})
export class ActionCardComponent {
  @Input() title = '';
  @Input() description = '';
  @Input() icon = 'mdi-plus';
  @Input() variant: ActionCardVariant = 'neutral';

  @Output() action = new EventEmitter<void>();

  get cardClasses(): string {
    const base =
      'group flex min-h-[132px] items-center gap-5 rounded-[28px] border px-6 py-6 text-left shadow-[0_24px_60px_-32px_rgba(15,23,42,0.18)] backdrop-blur transition hover:-translate-y-0.5';

    if (this.variant === 'primary') {
      return `${base} border-emerald-200 bg-white/90 hover:border-emerald-300 hover:bg-emerald-50/70`;
    }

    return `${base} border-slate-200 bg-white/90 hover:border-slate-300 hover:bg-slate-50/80`;
  }

  get iconClasses(): string {
    const base =
      'inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-[22px] text-white shadow-sm transition';

    if (this.variant === 'primary') {
      return `${base} bg-emerald-600 group-hover:bg-emerald-700`;
    }

    return `${base} bg-slate-900 group-hover:bg-slate-800`;
  }

  onAction(): void {
    this.action.emit();
  }
}