import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface ProductForm {
  code: string;
  name: string;
  subtitle: string;
  category: string;
  unitPrice: number | null;
}

@Component({
  selector: 'app-product-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-modal.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductModalComponent implements OnChanges {
  @Input() isOpen = false;
  @Input() isEditMode = false;
  @Input() categoryOptions: string[] = [];
  @Input() productForm: ProductForm = this.getEmptyForm();

  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<ProductForm>();

  localForm: ProductForm = this.getEmptyForm();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['productForm'] || changes['isOpen']) {
      this.localForm = {
        code: this.productForm.code ?? '',
        name: this.productForm.name ?? '',
        subtitle: this.productForm.subtitle ?? '',
        category: this.productForm.category ?? '',
        unitPrice: this.productForm.unitPrice ?? null,
      };
    }
  }

  onClose(): void {
    this.close.emit();
  }

  onSave(): void {
    this.save.emit({
      code: this.localForm.code,
      name: this.localForm.name,
      subtitle: this.localForm.subtitle,
      category: this.localForm.category,
      unitPrice: this.localForm.unitPrice,
    });
  }

  private getEmptyForm(): ProductForm {
    return {
      code: '',
      name: '',
      subtitle: '',
      category: '',
      unitPrice: null,
    };
  }
}