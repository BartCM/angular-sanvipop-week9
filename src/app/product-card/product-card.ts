import { Component, input, output } from '@angular/core';
import { Product } from '../interfaces/product';
import { IntlCurrencyPipe } from '../pipes/intl-currency-pipe';

@Component({
  selector: 'product-card',
  imports: [IntlCurrencyPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {

  product = input.required<Product>();
  deleted = output<Product>();

  deleteProduct() {
    this.deleted.emit(this.product());
  }

}
