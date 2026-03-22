import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface EntryProductOption {
  code: string;
  name: string;
  subtitle: string;
  category: string;
  unitPrice: number;
}

export interface EntryForm {
  code: string;
  productCode: string;
  category: string;
  unitPrice: number | null;
  quantity: number | null;
}

@Component({
  selector: 'app-entry-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './entry-modal.html',
})
export class EntryModalComponent implements OnChanges {
  @Input() isOpen = false;
  @Input() isEditMode = false;
  @Input() entryForm: EntryForm = this.getEmptyForm();
  @Input() productOptions: EntryProductOption[] = [];

  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<EntryForm>();
  @Output() createProduct = new EventEmitter<void>();

  localForm: EntryForm = this.getEmptyForm();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['entryForm'] || changes['isOpen']) {
      this.localForm = {
        ...this.entryForm,
      };
    }
  }

  get selectedProduct(): EntryProductOption | undefined {
    return this.productOptions.find(
      (product) => product.code === this.localForm.productCode
    );
  }

  get totalValue(): number {
    const quantity = Number(this.localForm.quantity ?? 0);
    const unitPrice = Number(this.localForm.unitPrice ?? 0);

    if (!Number.isFinite(quantity) || !Number.isFinite(unitPrice)) {
      return 0;
    }

    return quantity * unitPrice;
  }

  onProductChange(productCode: string): void {
    this.localForm.productCode = productCode;

    const product = this.productOptions.find((item) => item.code === productCode);

    if (!product) {
      this.localForm.category = '';
      this.localForm.unitPrice = null;
      return;
    }

    this.localForm.category = product.category;
    this.localForm.unitPrice = product.unitPrice;
  }

  onClose(): void {
    this.close.emit();
  }

  onCreateProduct(): void {
    this.createProduct.emit();
  }

  onSave(): void {
    const normalizedForm: EntryForm = {
      code: this.localForm.code.trim(),
      productCode: this.localForm.productCode.trim(),
      category: this.localForm.category.trim(),
      unitPrice:
        this.localForm.unitPrice === null || this.localForm.unitPrice === undefined
          ? null
          : Number(this.localForm.unitPrice),
      quantity:
        this.localForm.quantity === null || this.localForm.quantity === undefined
          ? null
          : Number(this.localForm.quantity),
    };

    this.save.emit(normalizedForm);
  }

  private getEmptyForm(): EntryForm {
    return {
      code: '',
      productCode: '',
      category: '',
      unitPrice: null,
      quantity: null,
    };
  }
}