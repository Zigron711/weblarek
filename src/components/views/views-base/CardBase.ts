import { ensureElement } from "../../../utils/utils";
import { Component } from "../../base/Component";

interface IBaseCard {
  title: string;
  price: number | null;
}

export abstract class CardBase<T = object> extends Component<IBaseCard & T> {
  protected titleElement: HTMLElement;
  protected priceElement: HTMLElement;

  constructor(container: HTMLElement) {
    super(container);

    this.titleElement = ensureElement<HTMLElement>('.card__title', this.container);
    this.priceElement = ensureElement<HTMLElement>('.card__price', this.container);
  }

  protected set title(value: string) {
    this.titleElement.textContent = value;
  }

  protected set price(value: number | null) {
    this.priceElement.textContent = value === null ? 'Бесценно' : `${value} синапсов`;
  }
}