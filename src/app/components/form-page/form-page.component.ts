import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-page',
  template: `
    <div class="form-container">
      <h1>Leave a Review</h1>

      <form [formGroup]="reviewForm" (ngSubmit)="onSubmit()" class="review-form">
        
        <!-- Name Field -->
        <div class="form-group">
          <label for="name">Your Name *</label>
          <input
            type="text"
            id="name"
            formControlName="name"
            class="form-control"
            [class.error]="reviewForm.get('name')?.invalid && reviewForm.get('name')?.touched"
          >
          <div *ngIf="reviewForm.get('name')?.invalid && reviewForm.get('name')?.touched" class="error-message">
            <span *ngIf="reviewForm.get('name')?.errors?.['required']">Name is required.</span>
            <span *ngIf="reviewForm.get('name')?.errors?.['minlength']">Name must be at least 3 characters.</span>
          </div>
        </div>

        <!-- Email Field -->
        <div class="form-group">
          <label for="email">Email *</label>
          <input
            type="email"
            id="email"
            formControlName="email"
            class="form-control"
            [class.error]="reviewForm.get('email')?.invalid && reviewForm.get('email')?.touched"
          >
          <div *ngIf="reviewForm.get('email')?.invalid && reviewForm.get('email')?.touched" class="error-message">
            <span *ngIf="reviewForm.get('email')?.errors?.['required']">Email is required.</span>
            <span *ngIf="reviewForm.get('email')?.errors?.['email']">Please enter a valid email.</span>
          </div>
        </div>

        <!-- Review Field -->
        <div class="form-group">
          <label for="review">Your Review *</label>
          <textarea
            id="review"
            formControlName="review"
            rows="4"
            class="form-control"
            [class.error]="reviewForm.get('review')?.invalid && reviewForm.get('review')?.touched"
          ></textarea>
          <div *ngIf="reviewForm.get('review')?.invalid && reviewForm.get('review')?.touched" class="error-message">
            <span *ngIf="reviewForm.get('review')?.errors?.['required']">Review is required.</span>
            <span *ngIf="reviewForm.get('review')?.errors?.['maxlength']">Review cannot exceed 300 characters.</span>
          </div>
        </div>

        <!-- Submit Button -->
        <button type="submit" [disabled]="reviewForm.invalid" class="submit-btn">
          Submit Review
        </button>
      </form>

      <!-- Success Message -->
      <div *ngIf="submitted" class="success-message">
        Thank you for your review!
      </div>
    </div>
  `,
  styles: [`
    .form-container {
      max-width: 600px;
      margin: 0 auto;
    }
    h1 {
      color: #333;
      text-align: center;
    }
    .review-form {
      background: #f9f9f9;
      padding: 2rem;
      border-radius: 8px;
      border: 1px solid #ddd;
    }
    .form-group {
      margin-bottom: 1.5rem;
    }
    label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: bold;
      color: #333;
    }
    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      box-sizing: border-box;
    }
    .form-control.error {
      border-color: #dc3545;
    }
    .error-message {
      color: #dc3545;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }
    .submit-btn {
      background-color: #28a745;
      color: white;
      border: none;
      padding: 0.75rem 2rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      width: 100%;
    }
    .submit-btn:disabled {
      background-color: #6c757d;
      cursor: not-allowed;
    }
    .success-message {
      background-color: #d4edda;
      color: #155724;
      padding: 1rem;
      border-radius: 4px;
      margin-top: 1rem;
      text-align: center;
    }
  `]
})
export class FormPageComponent implements OnInit {
  reviewForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.reviewForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      review: ['', [Validators.required, Validators.maxLength(300)]]
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.reviewForm.valid) {
      alert(`Review Submitted!\n\nName: ${this.reviewForm.value.name}\nEmail: ${this.reviewForm.value.email}\nReview: ${this.reviewForm.value.review}`);

      this.reviewForm.reset();
      this.submitted = true;

      setTimeout(() => {
        this.submitted = false;
      }, 3000);
    }
  }
}
