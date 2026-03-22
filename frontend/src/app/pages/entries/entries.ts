import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header';
import { ProductModalComponent } from '../../components/product-modal/product-modal';
import {
  EntryForm,
  EntryModalComponent,
  EntryProductOption,
} from '../../components/entry-modal/entry-modal';
import { ActionCardComponent } from '../../components/action-card/action-card';
import {
  EntriesTableComponent,
  EntryTableItem,
} from '../../components/entries-table/entries-table';
import {
  StockLevel,
  StockStatusCardComponent,
  StockStatusItem,
} from '../../components/stock-status-card/stock-status-card';

type EntryItem = EntryTableItem;

interface ProductItem {
  code: string;
  name: string;
  subtitle: string;
  category: string;
  quantity: number;
  unitPrice: number;
}

interface ProductForm {
  code: string;
  name: string;
  subtitle: string;
  category: string;
  unitPrice: number | null;
}

type ProductModalMode = 'create' | 'edit';
type EntryModalMode = 'create' | 'edit';

@Component({
  selector: 'app-entries',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    ProductModalComponent,
    EntryModalComponent,
    ActionCardComponent,
    EntriesTableComponent,
    StockStatusCardComponent,
  ],
  templateUrl: './entries.html',
})
export class EntriesComponent {
  searchTerm = '';

  pageSize = 10;
  currentPage = 1;
  readonly pageSizeOptions = [10, 20, 30];

  isProductModalOpen = false;
  productModalMode: ProductModalMode = 'create';
  editingProductCode: string | null = null;

  isEntryModalOpen = false;
  entryModalMode: EntryModalMode = 'create';
  editingEntryCode: string | null = null;

  readonly categoryOptions = ['Mercearia', 'Bebidas', 'Higiene', 'Limpeza'];

  productForm: ProductForm = this.getEmptyProductForm();
  entryForm: EntryForm = this.getEmptyEntryForm();

  products: ProductItem[] = [
    {
      code: '1001',
      name: 'Arroz Tipo 1',
      subtitle: 'Pacote 5 kg',
      category: 'Mercearia',
      quantity: 42,
      unitPrice: 28.9,
    },
    {
      code: '1002',
      name: 'Feijão Carioca',
      subtitle: 'Pacote 1 kg',
      category: 'Mercearia',
      quantity: 65,
      unitPrice: 8.5,
    },
    {
      code: '1003',
      name: 'Detergente Líquido',
      subtitle: 'Frasco 500 ml',
      category: 'Limpeza',
      quantity: 47,
      unitPrice: 3.1,
    },
    {
      code: '1004',
      name: 'Refrigerante 2L',
      subtitle: 'Garrafa 2 litros',
      category: 'Bebidas',
      quantity: 24,
      unitPrice: 8.8,
    },
    {
      code: '1005',
      name: 'Macarrão Espaguete',
      subtitle: 'Pacote 500 g',
      category: 'Mercearia',
      quantity: 90,
      unitPrice: 3.3,
    },
    {
      code: '1006',
      name: 'Sabão em pó 1kg',
      subtitle: 'Pacote 1 kg',
      category: 'Limpeza',
      quantity: 20,
      unitPrice: 13.99,
    },
  ];

  entries: EntryItem[] = [
    {
      code: '2001',
      productCode: '1001',
      date: '2026-03-22T09:15:00',
      product: 'Arroz Tipo 1',
      subtitle: 'Pacote 5 kg',
      category: 'Mercearia',
      quantity: 30,
      unitPrice: 28.9,
      total: 867,
    },
    {
      code: '2002',
      productCode: '1002',
      date: '2026-03-21T14:20:00',
      product: 'Feijão Carioca',
      subtitle: 'Pacote 1 kg',
      category: 'Mercearia',
      quantity: 50,
      unitPrice: 8.5,
      total: 425,
    },
    {
      code: '2003',
      productCode: '1003',
      date: '2026-03-20T11:40:00',
      product: 'Detergente Líquido',
      subtitle: 'Frasco 500 ml',
      category: 'Limpeza',
      quantity: 48,
      unitPrice: 3.1,
      total: 148.8,
    },
    {
      code: '2004',
      productCode: '1004',
      date: '2026-03-19T10:00:00',
      product: 'Refrigerante 2L',
      subtitle: 'Garrafa 2 litros',
      category: 'Bebidas',
      quantity: 24,
      unitPrice: 8.8,
      total: 211.2,
    },
    {
      code: '2005',
      productCode: '1005',
      date: '2026-03-18T16:35:00',
      product: 'Macarrão Espaguete',
      subtitle: 'Pacote 500 g',
      category: 'Mercearia',
      quantity: 60,
      unitPrice: 3.3,
      total: 198,
    },
    {
      code: '2006',
      productCode: '1006',
      date: '2026-03-17T08:50:00',
      product: 'Sabão em pó 1kg',
      subtitle: 'Pacote 1 kg',
      category: 'Limpeza',
      quantity: 20,
      unitPrice: 13.99,
      total: 279.8,
    },
  ];

  get filteredEntries(): EntryItem[] {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      return this.entries;
    }

    return this.entries.filter((entry) =>
      entry.code.toLowerCase().includes(term) ||
      entry.product.toLowerCase().includes(term) ||
      entry.subtitle.toLowerCase().includes(term) ||
      entry.category.toLowerCase().includes(term)
    );
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredEntries.length / this.pageSize));
  }

  get paginatedEntries(): EntryItem[] {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;

    return this.filteredEntries.slice(start, end);
  }

  get isEditMode(): boolean {
    return this.productModalMode === 'edit';
  }

  get isEntryEditMode(): boolean {
    return this.entryModalMode === 'edit';
  }

  get productOptions(): EntryProductOption[] {
    return this.products.map((product) => ({
      code: product.code,
      name: product.name,
      subtitle: product.subtitle,
      category: product.category,
      unitPrice: product.unitPrice,
    }));
  }

  get stockStatusItems(): StockStatusItem[] {
    const priority: Record<StockLevel, number> = {
      low: 0,
      moderate: 1,
      good: 2,
    };

    return this.products
      .map((product) => {
        const status = this.getStockLevel(product.quantity);

        return {
          code: product.code,
          name: product.name,
          subtitle: product.subtitle,
          category: product.category,
          quantity: product.quantity,
          status,
          statusLabel: this.getStockStatusLabel(status),
          hint: this.getStockStatusHint(status),
        };
      })
      .sort((a, b) => {
        const statusDiff = priority[a.status] - priority[b.status];

        if (statusDiff !== 0) {
          return statusDiff;
        }

        return a.quantity - b.quantity;
      });
  }

  onSearch(value: string): void {
    this.searchTerm = value;
    this.currentPage = 1;
  }

  onPageSizeSelect(value: string): void {
    this.pageSize = Number(value);
    this.currentPage = 1;
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage -= 1;
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage += 1;
    }
  }

  createEntry(): void {
    this.entryModalMode = 'create';
    this.editingEntryCode = null;
    this.entryForm = {
      ...this.getEmptyEntryForm(),
      code: this.generateNextEntryCode(),
    };
    this.isEntryModalOpen = true;
  }

  openEditEntry(entry: EntryItem): void {
    this.entryModalMode = 'edit';
    this.editingEntryCode = entry.code;
    this.entryForm = {
      code: entry.code,
      productCode: entry.productCode,
      category: entry.category,
      unitPrice: entry.unitPrice,
      quantity: entry.quantity,
    };
    this.isEntryModalOpen = true;
  }

  closeEntryModal(): void {
    this.isEntryModalOpen = false;
    this.entryModalMode = 'create';
    this.editingEntryCode = null;
    this.entryForm = this.getEmptyEntryForm();
  }

  saveEntry(form: EntryForm): void {
    const code = form.code.trim();
    const productCode = form.productCode.trim();
    const quantity = Number(form.quantity);
    const unitPrice = Number(form.unitPrice);

    if (!code || !productCode) {
      return;
    }

    if (!/^\d{4}$/.test(code)) {
      return;
    }

    if (!Number.isFinite(quantity) || quantity <= 0) {
      return;
    }

    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      return;
    }

    const selectedProduct = this.products.find(
      (product) => product.code === productCode
    );

    if (!selectedProduct) {
      return;
    }

    const category = selectedProduct.category;
    const total = quantity * unitPrice;

    if (this.isEntryEditMode) {
      const previousEntry = this.entries.find(
        (entry) => entry.code === this.editingEntryCode
      );

      if (!previousEntry) {
        return;
      }

      this.decreaseProductStock(previousEntry.productCode, previousEntry.quantity);
      this.increaseProductStock(productCode, quantity);

      this.entries = this.entries.map((entry) =>
        entry.code === this.editingEntryCode
          ? {
              ...entry,
              productCode,
              product: selectedProduct.name,
              subtitle: selectedProduct.subtitle,
              category,
              quantity,
              unitPrice,
              total,
            }
          : entry
      );

      this.closeEntryModal();
      return;
    }

    const newEntry: EntryItem = {
      code,
      productCode,
      date: new Date().toISOString(),
      product: selectedProduct.name,
      subtitle: selectedProduct.subtitle,
      category,
      quantity,
      unitPrice,
      total,
    };

    this.entries = [newEntry, ...this.entries];
    this.increaseProductStock(productCode, quantity);
    this.currentPage = 1;
    this.closeEntryModal();
  }

  createProduct(): void {
    this.productModalMode = 'create';
    this.editingProductCode = null;
    this.productForm = {
      ...this.getEmptyProductForm(),
      code: this.generateNextProductCode(),
    };
    this.isProductModalOpen = true;
  }

  openCreateProductFromEntry(): void {
    this.closeEntryModal();
    this.createProduct();
  }

  closeProductModal(): void {
    this.isProductModalOpen = false;
    this.productModalMode = 'create';
    this.editingProductCode = null;
    this.productForm = this.getEmptyProductForm();
  }

  saveProduct(form: ProductForm): void {
    const code = form.code.trim();
    const name = form.name.trim();
    const subtitle = form.subtitle.trim();
    const category = form.category.trim();
    const unitPrice = Number(form.unitPrice);

    if (!code || !name || !subtitle || !category) {
      return;
    }

    if (!/^\d{4}$/.test(code)) {
      return;
    }

    if (!Number.isFinite(unitPrice) || unitPrice < 0) {
      return;
    }

    const codeAlreadyExists = this.products.some((product) => product.code === code);

    if (codeAlreadyExists) {
      return;
    }

    const newProduct: ProductItem = {
      code,
      name,
      subtitle,
      category,
      quantity: 0,
      unitPrice,
    };

    this.products = [newProduct, ...this.products];
    this.closeProductModal();
  }

  onDelete(entry: EntryItem): void {
    this.entries = this.entries.filter((item) => item.code !== entry.code);
    this.decreaseProductStock(entry.productCode, entry.quantity);

    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    }
  }

  private getEmptyProductForm(): ProductForm {
    return {
      code: '',
      name: '',
      subtitle: '',
      category: '',
      unitPrice: null,
    };
  }

  private getEmptyEntryForm(): EntryForm {
    return {
      code: '',
      productCode: '',
      category: '',
      unitPrice: null,
      quantity: null,
    };
  }

  private generateNextProductCode(): string {
    if (!this.products.length) {
      return '1001';
    }

    const highestCode = Math.max(
      ...this.products.map((product) => Number(product.code) || 0)
    );

    return String(highestCode + 1).padStart(4, '0');
  }

  private generateNextEntryCode(): string {
    if (!this.entries.length) {
      return '2001';
    }

    const highestCode = Math.max(
      ...this.entries.map((entry) => Number(entry.code) || 0)
    );

    return String(highestCode + 1).padStart(4, '0');
  }

  private increaseProductStock(productCode: string, quantity: number): void {
    this.products = this.products.map((product) =>
      product.code === productCode
        ? { ...product, quantity: product.quantity + quantity }
        : product
    );
  }

  private decreaseProductStock(productCode: string, quantity: number): void {
    this.products = this.products.map((product) =>
      product.code === productCode
        ? { ...product, quantity: Math.max(0, product.quantity - quantity) }
        : product
    );
  }

  private getStockLevel(quantity: number): StockLevel {
    if (quantity <= 25) {
      return 'low';
    }

    if (quantity <= 60) {
      return 'moderate';
    }

    return 'good';
  }

  private getStockStatusLabel(status: StockLevel): string {
    if (status === 'low') {
      return 'Estoque baixo';
    }

    if (status === 'moderate') {
      return 'Estoque moderado';
    }

    return 'Estoque bom';
  }

  private getStockStatusHint(status: StockLevel): string {
    if (status === 'low') {
      return 'Reposição recomendada com prioridade.';
    }

    if (status === 'moderate') {
      return 'Acompanhe a saída dos itens.';
    }

    return 'Quantidade dentro do ideal.';
  }
}