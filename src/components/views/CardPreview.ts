import { CardBase } from "./views-base/CardBase";
import { IEvents } from "../base/Events";
import { ensureElement } from "../../utils/utils";
import { CDN_URL } from "../../utils/constants";
import { categoryMap } from "../../utils/constants";

interface ICardPreview {
  category: string;
  image: string;
  text: string;
  buttonText: string;
  buttonDisabled: boolean;
}

export class CardPreview extends CardBase<ICardPreview> {
  protected categoryElement: HTMLElement;
  protected imageElement: HTMLImageElement;
  protected textElement: HTMLElement;
  protected buttonElement: HTMLButtonElement;
  protected events: IEvents;

  constructor(events: IEvents, container: HTMLElement) {
    super(container);
    this.events = events;

    this.categoryElement = ensureElement<HTMLElement>('.card__category', this.container);
    this.imageElement = ensureElement<HTMLImageElement>('.card__image', this.container);
    this.textElement = ensureElement<HTMLElement>('.card__text', this.container);
    this.buttonElement = ensureElement<HTMLButtonElement>('.card__button', this.container);

    this.buttonElement.addEventListener('click', () => {
      this.events.emit('card:action');
    })
  }

  protected set category(value: string) {
    this.categoryElement.textContent = value;
    this.categoryElement.className = `card__category ${categoryMap[value as keyof typeof categoryMap]}`;
  }

  protected set image(value: string) {
    this.imageElement.src = `${CDN_URL}/${value}`;
  }

  protected set text(value: string) {
    this.textElement.textContent = value;
  }

  protected set buttonText(value: string) {
    this.buttonElement.textContent = value;
  }

  protected set buttonDisabled(value: boolean) {
    this.buttonElement.disabled = value;
  }
}