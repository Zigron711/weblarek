import { Component } from "../../base/Component";
import { ensureElement } from "../../../utils/utils";
import { IEvents } from "../../base/Events";

interface IBaseForm {
  errors?: string;
  valid: boolean;
}

export abstract class BaseForm<T = object> extends Component<IBaseForm & T> {
  protected formElement: HTMLFormElement;
  protected buttonElement: HTMLButtonElement;
  protected errorsElement: HTMLElement;
  protected events: IEvents;

  constructor(events: IEvents, container: HTMLElement, eventName: string) {
    super(container);
    this.events = events;

    this.formElement = this.container as HTMLFormElement;
    this.buttonElement = ensureElement<HTMLButtonElement>('button[type="submit"]', this.container);
    this.errorsElement = ensureElement<HTMLElement>('.form__errors', this.container);

    this.container.addEventListener('submit', (event) => {
      event.preventDefault();
      this.events.emit(eventName);
    });
  }

  protected set errors(value: string) {
    this.errorsElement.textContent = value;
  }

  protected set valid(value: boolean) {
    this.buttonElement.disabled = !value;
  }
}
