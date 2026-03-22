import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  protected hidePassword = true;
  protected isSubmitting = false;

  // Altere aqui caso sua rota principal seja outra, como '/d'
  private readonly redirectAfterLogin = '/dashboard';

  protected readonly loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    remember: [true],
  });

  protected togglePassword(): void {
    this.hidePassword = !this.hidePassword;
  }

  protected submit(): void {
    this.loginForm.markAllAsTouched();

    if (this.loginForm.invalid || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;

    const payload = this.loginForm.getRawValue();
    console.log('Login payload:', payload);

    // Aqui depois você conecta com sua API/autenticação real
    this.router.navigateByUrl(this.redirectAfterLogin);
  }

  protected hasError(fieldName: 'email' | 'password'): boolean {
    const field = this.loginForm.controls[fieldName];
    return field.invalid && (field.dirty || field.touched);
  }
}