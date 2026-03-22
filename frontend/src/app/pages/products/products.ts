import { Component } from '@angular/core';

import { CategoryCardComponent } from '../../components/category-card/category-card';
import { HeaderComponent } from '../../components/header/header';
import { ProductModalComponent } from '../../components/product-modal/product-modal';
import { ProductTableComponent } from '../../components/product-table/product-table';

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

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    HeaderComponent,
    CategoryCardComponent,
    ProductTableComponent,
    ProductModalComponent,
  ],
  templateUrl: './products.html',
})
export class ProductsComponent {
  searchTerm = '';

  pageSize = 10;
  currentPage = 1;
  readonly pageSizeOptions = [10, 20, 30];

  isProductModalOpen = false;
  productModalMode: ProductModalMode = 'create';
  editingProductCode: string | null = null;

  readonly categoryOptions = ['Mercearia', 'Bebidas', 'Higiene', 'Limpeza'];

  productForm: ProductForm = this.getEmptyForm();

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
      name: 'Macarrão Espaguete',
      subtitle: 'Pacote 500 g',
      category: 'Mercearia',
      quantity: 90,
      unitPrice: 4.75,
    },
    {
      code: '1004',
      name: 'Óleo de Soja',
      subtitle: 'Frasco 900 ml',
      category: 'Mercearia',
      quantity: 38,
      unitPrice: 7.9,
    },
    {
      code: '1005',
      name: 'Açúcar Refinado',
      subtitle: 'Pacote 1 kg',
      category: 'Mercearia',
      quantity: 55,
      unitPrice: 5.2,
    },
    {
      code: '1006',
      name: 'Café Torrado',
      subtitle: 'Pacote 500 g',
      category: 'Mercearia',
      quantity: 31,
      unitPrice: 14.9,
    },
    {
      code: '1007',
      name: 'Leite Integral',
      subtitle: 'Caixa 1 L',
      category: 'Bebidas',
      quantity: 72,
      unitPrice: 6.4,
    },
    {
      code: '1008',
      name: 'Sabonete Neutro',
      subtitle: 'Unidade 90 g',
      category: 'Higiene',
      quantity: 110,
      unitPrice: 2.35,
    },
    {
      code: '1009',
      name: 'Detergente Líquido',
      subtitle: 'Frasco 500 ml',
      category: 'Limpeza',
      quantity: 47,
      unitPrice: 3.1,
    },
    {
      code: '1010',
      name: 'Papel Higiênico',
      subtitle: 'Pacote com 12 rolos',
      category: 'Higiene',
      quantity: 26,
      unitPrice: 18.9,
    },
  ];

  readonly categories = [
    { name: 'Mercearia', value: '252 itens', share: 38 },
    { name: 'Bebidas', value: '72 itens', share: 22 },
    { name: 'Higiene', value: '157 itens', share: 25 },
    { name: 'Limpeza', value: '47 itens', share: 15 },
  ];

  get filteredProducts(): ProductItem[] {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      return this.products;
    }

    return this.products.filter((product) =>
      product.code.toLowerCase().includes(term) ||
      product.name.toLowerCase().includes(term) ||
      product.subtitle.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
    );
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredProducts.length / this.pageSize));
  }

  get paginatedProducts(): ProductItem[] {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;

    return this.filteredProducts.slice(start, end);
  }

  get isEditMode(): boolean {
    return this.productModalMode === 'edit';
  }

  onSearch(value: string): void {
    this.searchTerm = value;
    this.currentPage = 1;
  }

  onPageSizeChange(value: string): void {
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

  createProduct(): void {
    this.productModalMode = 'create';
    this.editingProductCode = null;
    this.productForm = {
      ...this.getEmptyForm(),
      code: this.generateNextCode(),
    };
    this.isProductModalOpen = true;
  }

  openEditProduct(product: ProductItem): void {
    this.productModalMode = 'edit';
    this.editingProductCode = product.code;
    this.productForm = {
      code: product.code,
      name: product.name,
      subtitle: product.subtitle,
      category: product.category,
      unitPrice: product.unitPrice,
    };
    this.isProductModalOpen = true;
  }

  closeProductModal(): void {
    this.isProductModalOpen = false;
    this.productModalMode = 'create';
    this.editingProductCode = null;
    this.productForm = this.getEmptyForm();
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

    if (this.isEditMode) {
      this.products = this.products.map((product) =>
        product.code === this.editingProductCode
          ? {
              ...product,
              name,
              subtitle,
              category,
              unitPrice,
            }
          : product
      );

      this.closeProductModal();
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
    this.currentPage = 1;
    this.closeProductModal();
  }

  disableProduct(product: ProductItem): void {
    console.log('Desativar produto:', product);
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

  private generateNextCode(): string {
    if (!this.products.length) {
      return '1001';
    }

    const highestCode = Math.max(
      ...this.products.map((product) => Number(product.code) || 0)
    );

    return String(highestCode + 1).padStart(4, '0');
  }
}