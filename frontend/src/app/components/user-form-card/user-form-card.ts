import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-form-card',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form-card.html',
})
export class UserFormCardComponent {
  @Input({ required: true }) userForm!: FormGroup;
  @Input() isEditing = false;
  @Input() feedbackMessage = '';
  @Input() roleOptions: Array<{ value: string; label: string }> = [];

  @Output() submitForm = new EventEmitter<void>();
  @Output() phoneInputChange = new EventEmitter<string>();
}