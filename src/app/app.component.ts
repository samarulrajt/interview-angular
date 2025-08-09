import { Component, computed, signal } from '@angular/core';
import { CartService } from './cart.service';

interface CartItem {
  id: number;
  name: string;
  price: number;
}
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  providers: [CartService]
})
export class AppComponent {
  title = 'interview-angular';
  cartItems: CartItem[] = [];
  cartCount: number = 0;


  constructor(private _CartService: CartService){

  }

  insertItem() {
    this._CartService.addItem({id: Math.random(), name: 'Apple', price: 10.2});
    this.cartItems = this._CartService.items();
    this.cartCount = this._CartService.cartCount();
  }

}
