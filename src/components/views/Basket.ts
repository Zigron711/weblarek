import { Component } from "../base/Component";
import { IEvents } from "../base/Events";
import { ensureElement } from "../../utils/utils";

interface IBasket {
  list: HTMLElement[];
  price: number;
  buttonDisabled: boolean;
}

export class Basket extends Component<IBasket> {
  protected listElement: HTMLElement;
  protected priceElement: HTMLElement;
  protected buttonElement: HTMLButtonElement;
  protected events: IEvents;

  constructor(events: IEvents, container: HTMLElement) {
    super(container);
    this.events = events;

    this.listElement = ensureElement<HTMLElement>('.basket__list', this.container);
    this.priceElement = ensureElement<HTMLElement>('.basket__price', this.container);
    this.buttonElement = ensureElement<HTMLButtonElement>('.basket__button', this.container);

    this.buttonElement.addEventListener('click', () => {
      this.events.emit('basket:arranged');
    })
  }

  set list (items: HTMLElement[]) {
    this.listElement.replaceChildren(...items);
  }

  set price (value: number) {
    this.priceElement.textContent = `${String(value)} синапсов`;
  }

  protected set buttonDisabled(value: boolean) {
    this.buttonElement.disabled = value;
  }
}