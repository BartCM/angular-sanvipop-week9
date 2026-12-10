import { Component, signal, computed } from '@angular/core';
import { Product } from '../interfaces/product';
import { ProductForm } from '../product-form/product-form';
import { ProductCard } from '../product-card/product-card';
import { FormsModule } from '@angular/forms';
import { Category } from '../interfaces/category';

@Component({
  selector: 'products-page',
  imports: [ProductForm, ProductCard, FormsModule],
  templateUrl: './products-page.html',
  styleUrl: './products-page.css',
})
export class ProductsPage {

  products = signal<Product[]>([]);
  search = signal('');
  category = signal('0');

  filteredProducts = computed(() => {
    const search = this.search().toLowerCase().trim();
    const category = this.category();

    return this.products().filter(product =>
      (
        product.title.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search)
      ) &&
      (category === '0' || product.category === category)
    );
  });

  categories: Category[] = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Vehicles and motor' },
    { id: 3, name: 'Sports and hobbies' },
    { id: 5, name: 'Other' },
  ];

  #nextId = 1;

  deleteProduct(product: Product): void {
    this.products.update(products => products.filter(p => p !== product));
  }

  addProduct(product: Product): void {
    product.id = this.#nextId++;
    this.products.update(products => [...products, product]);
  }
}
