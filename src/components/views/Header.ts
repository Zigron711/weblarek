import { ensureElement } from "../../utils/utils";
import { Component } from "../base/Component";
import { IEvents } from "../base/Events";

interface IHeader {
  counter: number;
}

export class Header extends Component<IHeader> {
  protected basketButton: HTMLButtonElement;
  protected counterElement: HTMLElement;
  protected events: IEvents;

  constructor(events: IEvents, container: HTMLElement) {
    super(container);

    this.basketButton = ensureElement<HTMLButtonElement>('.header__basket', this.container);
    this.counterElement = ensureElement<HTMLElement>('.header__basket-counter', this.container);
    this.events = events;

    this.basketButton.addEventListener('click', () => {
      this.events.emit('basket:opened');
    })
  }

  set counter(value: number) {
    this.counterElement.textContent = String(value);
  }
}