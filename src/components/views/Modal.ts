import { Component } from "../base/Component";
import { IEvents } from "../base/Events";
import { ensureElement } from "../../utils/utils";

interface IModal {
  content: HTMLElement;
}

export class Modal extends Component<IModal> {
  protected closeButton: HTMLButtonElement;
  protected modalContent: HTMLElement;
  protected events: IEvents;

  constructor(events: IEvents, container: HTMLElement) {
    super(container);
    this.events = events;

    this.closeButton = ensureElement<HTMLButtonElement>('.modal__close', this.container);
    this.modalContent = ensureElement<HTMLElement>('.modal__content', this.container);

    this.closeButton.addEventListener('click', () => {
      this.close();
      this.events.emit('modal:closed');
    })

    this.container.addEventListener('click', (e) => {
      if (e.target === this.container) {
        this.close();
        this.events.emit('modal:closed');
      }
    });
  }

  set content (element: HTMLElement) {
    this.modalContent.replaceChildren(element);
  }

  open(): void {
    this.container.classList.add('modal_active');
  }

  close(): void {
    this.container.classList.remove('modal_active');
    this.modalContent.replaceChildren();
  }

  render(data: IModal): HTMLElement {
    super.render(data);
    this.open();
    return this.container;
  }
}