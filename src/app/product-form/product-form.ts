import { Component, signal, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../interfaces/product';
import { Category } from '../interfaces/category';

@Component({
  selector: 'product-form',
  imports: [FormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {

  added = output<Product>();

  imagePreview = signal('');
  filename = '';

  newProduct: Product = {
    category: '',
    title: '',
    description: '',
    price: 0,
    mainPhoto: ''
  };

  categories: Category[] = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Vehicles and motor' },
    { id: 3, name: 'Sports and hobbies' },
    { id: 5, name: 'Other' },
  ];

  changeImage(fileInput: HTMLInputElement): void {
    if (!fileInput.files || fileInput.files.length === 0) {
      this.imagePreview.set('');
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(fileInput.files[0]);

    reader.addEventListener('load', () => {
      this.imagePreview.set(reader.result as string);
    });
  }

  addProduct(): void {
    this.newProduct.mainPhoto = this.imagePreview();
    this.added.emit({ ...this.newProduct })
    this.newProduct = {
      category: '',
      title: '',
      description: '',
      price: 0,
      mainPhoto: ''
    };

    this.filename = '';
    this.imagePreview.set('');
  }

}