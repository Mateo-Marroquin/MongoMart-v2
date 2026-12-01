import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './admin-page.html',
})
export class AdminPage {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/api/products';

  isLoading = signal(false);
  successMessage = signal<string | null>(null);
  errorMessage = signal<string | null>(null);

  productForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    area: ['', [Validators.required]],
    price: [0, [Validators.required, Validators.min(1)]],
    stock: [1, [Validators.required, Validators.min(0)]],
    imgUrl: ['', [Validators.required]],
    description: ['', [Validators.required, Validators.minLength(5)]],
  });

  onSubmit() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.successMessage.set(null);
    this.errorMessage.set(null);

    const newProduct = this.productForm.getRawValue();

    this.http.post(this.apiUrl, newProduct).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.successMessage.set('¡Producto agregado al catálogo!');
        this.productForm.reset({ name: '', area: '', price: 0, stock: 1, imgUrl: '', description: '' });
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(err.error?.message || 'Error al guardar el producto');
      },
    });
  }
}
