import { TPayment } from "../../types";
import { BaseForm } from "./views-base/BaseForm";
import { IEvents } from "../base/Events";
import { ensureElement, ensureAllElements } from "../../utils/utils";

interface IOrderForm {
  payment: TPayment;
  address: string;
}

export class OrderForm extends BaseForm<IOrderForm> {
  protected buttonsElements: HTMLButtonElement[];
  protected addressElement: HTMLInputElement;
  protected events: IEvents;

  constructor(events: IEvents, container: HTMLElement) {
    super(events, container, 'order:submitted');
    this.events = events;

    this.buttonsElements = ensureAllElements<HTMLButtonElement>(
      '.order__buttons .button',
      this.container
    );
    this.addressElement = ensureElement<HTMLInputElement>('.form__input', this.container);

    this.buttonsElements.forEach((button) => {
      button.addEventListener('click', () => {
        this.events.emit('order:changed', { 
            field: 'payment',
            value: button.name
          });
      });
    });

    this.addressElement.addEventListener('input', () => {
      this.events.emit('order:changed', {
        field: 'address',
        value: this.addressElement.value
      });
    });
  }

  protected set payment(value: TPayment) {
    this.buttonsElements.forEach((button) => {
      button.classList.toggle('button_alt-active', button.name === value);
    });
  }

  protected set address(value: string) {
    this.addressElement.value = value;
  }
}