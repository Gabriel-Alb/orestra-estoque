import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { HeaderComponent } from '../../components/header/header';
import { UserFormCardComponent } from '../../components/user-form-card/user-form-card';
import { UserTableComponent } from '../../components/user-table/user-table';

type UserRole = 'admin' | 'analyst';
type UserStatus = 'pending' | 'active' | 'inactive';

interface UserItem {
  code: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  invitationSentAt: string | null;
}

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, HeaderComponent, UserFormCardComponent, UserTableComponent],
  templateUrl: './users.html',
})
export class UsersComponent {
  private readonly fb = inject(FormBuilder);

  readonly roleOptions = [
    { value: 'analyst', label: 'Analista' },
    { value: 'admin', label: 'Administrador' },
  ];

  readonly pageSizeOptions = [10, 20, 30];

  searchTerm = '';
  currentPage = 1;
  pageSize = 10;
  editingUserCode: string | null = null;
  feedbackMessage = '';

  userForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(160)]],
    phone: ['', [Validators.required, Validators.minLength(14)]],
    role: ['analyst' as UserRole, [Validators.required]],
  });

  users: UserItem[] = [
    {
      code: '0001',
      fullName: 'Gabriel Albuquerque',
      email: 'gabriel@orestra.com',
      phone: '(11) 98765-4321',
      role: 'admin',
      status: 'active',
      createdAt: '2026-03-20T10:00:00',
      invitationSentAt: '2026-03-20T10:02:00',
    },
    {
      code: '0002',
      fullName: 'Mariana Souza',
      email: 'mariana@orestra.com',
      phone: '(11) 97654-1122',
      role: 'analyst',
      status: 'pending',
      createdAt: '2026-03-21T09:30:00',
      invitationSentAt: '2026-03-21T09:35:00',
    },
    {
      code: '0003',
      fullName: 'Carlos Lima',
      email: 'carlos@orestra.com',
      phone: '(11) 96543-2211',
      role: 'analyst',
      status: 'inactive',
      createdAt: '2026-03-21T14:20:00',
      invitationSentAt: '2026-03-21T14:25:00',
    },
  ];

  get isEditing(): boolean {
    return this.editingUserCode !== null;
  }

  get filteredUsers(): UserItem[] {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      return this.users;
    }

    return this.users.filter((user) =>
      [user.code, user.fullName, user.email, user.phone, this.getRoleLabel(user.role)]
        .join(' ')
        .toLowerCase()
        .includes(term)
    );
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredUsers.length / this.pageSize));
  }

  get paginatedUsers(): UserItem[] {
    const safePage = Math.min(this.currentPage, this.totalPages);
    const startIndex = (safePage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;

    return this.filteredUsers.slice(startIndex, endIndex);
  }

  onPhoneInput(value: string): void {
    this.userForm.controls.phone.setValue(this.formatPhone(value), { emitEvent: false });
  }

  onSubmit(): void {
    this.feedbackMessage = '';

    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const formValue = this.userForm.getRawValue();

    if (this.isEditing && this.editingUserCode) {
      const index = this.users.findIndex((user) => user.code === this.editingUserCode);

      if (index >= 0) {
        this.users[index] = {
          ...this.users[index],
          fullName: formValue.fullName.trim(),
          email: formValue.email.trim().toLowerCase(),
          phone: formValue.phone.trim(),
          role: formValue.role,
        };

        this.users = [...this.users];
        this.feedbackMessage = 'Usuário atualizado com sucesso.';
      }
    } else {
      const newUser: UserItem = {
        code: this.generateNextCode(),
        fullName: formValue.fullName.trim(),
        email: formValue.email.trim().toLowerCase(),
        phone: formValue.phone.trim(),
        role: formValue.role,
        status: 'pending',
        createdAt: new Date().toISOString(),
        invitationSentAt: new Date().toISOString(),
      };

      this.users = [newUser, ...this.users];
      this.feedbackMessage = `Usuário cadastrado com sucesso. Convite enviado para ${newUser.email}.`;
    }

    this.resetForm();
    this.currentPage = 1;
  }

  onEdit(user: UserItem): void {
    this.feedbackMessage = '';
    this.editingUserCode = user.code;

    this.userForm.patchValue({
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      role: user.role,
    });
  }

  onDisable(user: UserItem): void {
    const index = this.users.findIndex((item) => item.code === user.code);

    if (index < 0) {
      return;
    }

    this.users[index] = {
      ...this.users[index],
      status: 'inactive',
    };

    this.users = [...this.users];
    this.feedbackMessage = 'Usuário desativado com sucesso.';
  }

  onSearch(value: string): void {
    this.searchTerm = value;
    this.currentPage = 1;
  }

  onPageSizeSelect(value: string): void {
    const parsedValue = Number(value);
    this.pageSize = Number.isNaN(parsedValue) ? 10 : parsedValue;
    this.currentPage = 1;
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  private getRoleLabel(role: UserRole): string {
    return role === 'admin' ? 'Administrador' : 'Analista';
  }

  private resetForm(): void {
    this.editingUserCode = null;
    this.userForm.reset({
      fullName: '',
      email: '',
      phone: '',
      role: 'analyst',
    });
    this.userForm.markAsPristine();
    this.userForm.markAsUntouched();
  }

  private generateNextCode(): string {
    const lastNumber = this.users.reduce((highest, user) => {
      const numericPart = Number(user.code);
      return numericPart > highest ? numericPart : highest;
    }, 0);

    return String(lastNumber + 1).padStart(4, '0');
  }

  private formatPhone(value: string): string {
    const digits = value.replace(/\D/g, '').slice(0, 11);

    if (digits.length <= 2) {
      return digits ? `(${digits}` : '';
    }

    if (digits.length <= 6) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    }

    if (digits.length <= 10) {
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    }

    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
  }
}