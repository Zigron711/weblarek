import { CardBase } from "./views-base/CardBase";
import { ensureElement } from "../../utils/utils";
import { IEvents } from "../base/Events";
import { CDN_URL } from "../../utils/constants";
import { categoryMap } from "../../utils/constants";

interface ICardCatalog {
  category: string;
  image: string;
}

export class CardCatalog extends CardBase<ICardCatalog>{
  protected categoryElement: HTMLElement;
  protected imageElement: HTMLImageElement;
  protected events: IEvents;

  constructor(events: IEvents, container: HTMLElement, onClick: () => void) {
    super(container)
    this.events = events;

    this.categoryElement = ensureElement<HTMLElement>('.card__category', this.container);
    this.imageElement = ensureElement<HTMLImageElement>('.card__image', this.container);

    if (onClick) {
      this.container.addEventListener('click', onClick);
    }
  }

  protected set category(value: string) {
    this.categoryElement.textContent = value;
    this.categoryElement.className = `card__category ${categoryMap[value as keyof typeof categoryMap]}`;
  }

  protected set image(value: string) {
    this.imageElement.src = `${CDN_URL}/${value}`;
  }
}