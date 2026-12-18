import { IProduct } from "../../types";
import { IEvents } from "../base/Events";

export class Cart {
  private _items: IProduct[] = [];
  protected events: IEvents;

  constructor(events: IEvents) {
    this.events = events;
  }

  addItem(product: IProduct) {
    this._items.push(product);

    this.events.emit('cart:changed');
  }

  get items(): IProduct[] {
    return this._items;
  }

  removeItem(product: IProduct): void {
    const index = this._items.findIndex(item => item.id === product.id);
    if(index !== -1) {
      this._items.splice(index, 1);
      
      this.events.emit('cart:changed');
    }else {
      console.log(`Товара ${product.title} нет в корзине`)
    }
  }

  getPrice(): number {
    const price = this._items.reduce((acc, item) => {
      if(item.price === null) {
        return acc + 0;
      }else {
        return acc + item.price;
      }
    }, 0)
    return price;
  }

  getCount(): number {
    const count = this._items.length;
    return count;
  }

  hasItem(id: string): boolean {
    const hasIndex = this._items.some(item => item.id === id);
    return hasIndex;
  }

  clearCart(): void {
    this._items = [];

    this.events.emit('cart:changed');
  }
}