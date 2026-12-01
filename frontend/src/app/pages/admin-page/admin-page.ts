import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import {Product} from '../../interfaces/product';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './admin-page.html',
})
export class AdminPage implements OnInit {
  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/products';

  products = signal<Product[]>([]);
  editingId = signal<string | null>(null);
  isLoading = signal(false);
  successMessage = signal<string | null>(null);
  errorMessage = signal<string | null>(null);

  productForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    area: ['', [Validators.required]],
    price: [0, [Validators.required, Validators.min(1)]],
    stock: [1, [Validators.required, Validators.min(0)]],
    imgUrl: ['', [Validators.required]],
    //description: ['', [Validators.required, Validators.minLength(5)]],
  });

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.http.get<Product[]>(this.apiUrl).subscribe({
      next: (data) => this.products.set(data),
      error: (err) => console.error('Error al cargar productos:', err),
    });
  }

  onSubmit() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.successMessage.set(null);
    this.errorMessage.set(null);

    const payload = this.productForm.getRawValue();
    const currentId = this.editingId();

    const request$ = currentId
      ? this.http.put<Product>(`${this.apiUrl}/${currentId}`, payload)
      : this.http.post<Product>(this.apiUrl, payload);

    request$.subscribe({
      next: (savedProduct) => {
        this.isLoading.set(false);
        if (currentId) {
          this.products.update((list) =>
            list.map((p) => (p._id === currentId ? savedProduct : p))
          );
          this.successMessage.set('Producto actualizado correctamente');
        } else {
          this.products.update((list) => [savedProduct, ...list]);
          this.successMessage.set('Producto agregado al catálogo');
        }
        this.cancelEdit();
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(err.error?.message || 'Error al guardar el producto');
      },
    });
  }

  startEdit(product: Product) {
    if (!product._id) return;
    this.editingId.set(product._id);
    this.successMessage.set(null);
    this.errorMessage.set(null);

    this.productForm.patchValue({
      name: product.name,
      area: product.area,
      price: product.price,
      stock: product.stock,
      imgUrl: product.imgUrl,
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit() {
    this.editingId.set(null);
    this.productForm.reset({
      name: '',
      area: '',
      price: 0,
      stock: 1,
      imgUrl: '',
      //description: '',
    });
  }

  deleteProduct(id?: string) {
    if (!id) return;

    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => {
        this.products.update((list) => list.filter((p) => p._id !== id));
        if (this.editingId() === id) this.cancelEdit();
        this.successMessage.set('Producto eliminado');
      },
      error: (err) => {
        this.errorMessage.set(err.error?.message || 'Error al eliminar el producto');
      },
    });
  }
}
