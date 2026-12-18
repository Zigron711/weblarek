import { CardBase } from "./views-base/CardBase";
import { IEvents } from "../base/Events";
import { ensureElement } from "../../utils/utils";

interface ICardBasket{
  index: number;
}

export class CardBasket extends CardBase<ICardBasket> {
  protected indexElement: HTMLElement;
  protected buttonElement: HTMLButtonElement;
  protected events: IEvents;

  constructor(events: IEvents, container: HTMLElement, removeCard: () => void) {
    super(container);
    this.events = events;

    this.indexElement = ensureElement<HTMLElement>('.basket__item-index', this.container);
    this.buttonElement = ensureElement<HTMLButtonElement>('.basket__item-delete', this.container);

    if(removeCard){
      this.buttonElement.addEventListener('click', removeCard);
    }
  }

  protected set index(value: number) {
    this.indexElement.textContent = String(value);
  }
}