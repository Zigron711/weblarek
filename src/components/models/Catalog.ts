import { IProduct } from "../../types";
import { IEvents } from "../base/Events";

export class Catalog {
  private _products: IProduct[] = [];
  private _selectedProduct: IProduct | null = null;
  protected events: IEvents;
  
  constructor(events: IEvents) {
    this.events = events;
  }

  set products(products: IProduct[]) {
    this._products = products;

    this.events.emit('catalog:changed');
  }

  get products(): IProduct[]{
    return this._products;
  }

  getProductById(id: string): IProduct | undefined {
    const hasItem = this._products.find(item => item.id === id);
    return hasItem;
  }

  set selectedProduct(product: IProduct) {
    this._selectedProduct = product;

    this.events.emit('product:selected', product);
  }

  get selectedProduct(): IProduct | null {
    return this._selectedProduct;
  }
}