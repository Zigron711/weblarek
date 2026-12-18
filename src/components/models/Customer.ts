import { IBuyer, TPayment } from "../../types";
import { IEvents } from "../base/Events";

export class Customer {
  private payment: TPayment = '';
  private address: string = '';
  private email: string = '';
  private phone: string = '';

  protected events: IEvents;
    
    constructor(events: IEvents) {
      this.events = events;
    }

  validator(): Partial<Record<keyof IBuyer, string>> {
    const errors: Partial<Record<keyof IBuyer, string>> = {};

    if(!this.payment) {
      errors.payment = 'Укажите способ оплаты'
    }
    if(!this.address) {
      errors.address = 'Укажите адрес'
    }
    if(!this.email) {
      errors.email = 'Укажите email'
    }
    if(!this.phone) {
      errors.phone = 'Укажите номер телефона'
    }
    return errors;
  }

  setInfo(data: Partial<IBuyer>): void {
    if(data.payment !== undefined) {
      this.payment = data.payment;
      this.events.emit('info:changed');
    }if(data.address !== undefined) {
      this.address = data.address;
      this.events.emit('info:changed');
    }if(data.email !== undefined) {
      this.email = data.email;
      this.events.emit('info:changed');
    }if(data.phone !== undefined) {
      this.phone = data.phone;
      this.events.emit('info:changed');
    }
  }

  getInfo(): IBuyer {
    return {payment: this.payment, address: this.address, email: this.email, phone: this.phone}
  }

  clearInfo(): void {
    this.payment = '';
    this.address = '';
    this.email = '';
    this.phone = '';
    this.events.emit('info:changed');
  }
}