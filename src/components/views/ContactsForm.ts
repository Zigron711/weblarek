import { BaseForm } from "./views-base/BaseForm";
import { IEvents } from "../base/Events";
import { ensureElement } from "../../utils/utils";

interface IContactsForm {
  email: string;
  phone: string;
}

export class ContactsForm extends BaseForm<IContactsForm> {
  protected emailElement: HTMLInputElement;
  protected phoneElement: HTMLInputElement;
  protected events: IEvents;

  constructor(events: IEvents, container: HTMLElement) {
    super(events, container, 'contacts:submitted');
    this.events = events;

    this.emailElement = ensureElement<HTMLInputElement>('input[name="email"]', this.container);
    this.phoneElement = ensureElement<HTMLInputElement>('input[name="phone"]', this.container);

    this.emailElement.addEventListener('input', () => {
      this.events.emit('contacts:changed', {
        field: 'email',
        value: this.emailElement.value
      });
    });

    this.phoneElement.addEventListener('input', () => {
      this.events.emit('contacts:changed', {
        field: 'phone',
        value: this.phoneElement.value
      });
    });
  }

  protected set email(value: string) {
    this.emailElement.value = value;
  }

  protected set phone(value: string) {
    this.phoneElement.value = value;
  }
}