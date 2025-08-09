import { computed, Injectable, signal } from '@angular/core';

interface CartItem {
  id: number;
  name: string;
  price: number;
}

@Injectable()
export class CartService {
  items = signal<CartItem[]>([]);
  readonly cartCount = computed(() => this.items().length);
  constructor() { }

  addItem(item: CartItem) {
    this.items.update(current => [...current, item]);
  }

}
