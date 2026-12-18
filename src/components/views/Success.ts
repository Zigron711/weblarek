import { Component } from "../base/Component";
import { IEvents } from "../base/Events";
import { ensureElement } from "../../utils/utils";

interface ISuccess {
  total: number;
}

export class Success extends Component<ISuccess> {
  protected descriptionElement: HTMLElement;
  protected buttonElement: HTMLButtonElement;
  protected events: IEvents;

  constructor(events: IEvents, container: HTMLElement) {
    super(container);
    this.events = events;

    this.buttonElement = ensureElement<HTMLButtonElement>('.order-success__close', this.container);
    this.descriptionElement = ensureElement<HTMLElement>('.order-success__description', this.container);

    this.buttonElement.addEventListener('click', () => {
      this.events.emit('modal:closed');
    })
  }

  protected set total (value: number) {
    this.descriptionElement.textContent = `Списано ${value} синапсов`
  }
}