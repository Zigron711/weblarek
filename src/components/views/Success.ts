import { Component } from "../base/Component";
import { ensureElement } from "../../utils/utils";

interface ISuccess {
  total: number;
}

export class Success extends Component<ISuccess> {
  protected descriptionElement: HTMLElement;
  protected buttonElement: HTMLButtonElement;

  constructor(container: HTMLElement, click: () => void) {
    super(container);

    this.buttonElement = ensureElement<HTMLButtonElement>('.order-success__close', this.container);
    this.descriptionElement = ensureElement<HTMLElement>('.order-success__description', this.container);

    if (click) {
      this.buttonElement.addEventListener('click', click);
    }
  }

  protected set total (value: number) {
    this.descriptionElement.textContent = `Списано ${value} синапсов`
  }
}