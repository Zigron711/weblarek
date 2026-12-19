import './scss/styles.scss';
import { Catalog } from './components/models/Catalog';
import { LarekApi } from './components/models/LarekApi';
import { Api } from './components/base/Api';
import { API_URL } from './utils/constants';
import { EventEmitter } from './components/base/Events';
import { Gallery } from './components/views/Gallery';
import { cloneTemplate, ensureElement } from './utils/utils';
import { CardCatalog } from './components/views/CardCatalog';
import { Modal } from './components/views/Modal';
import { IOrder, IProduct, TPayment } from './types';
import { CardPreview } from './components/views/CardPreview';
import { Basket } from './components/views/Basket';
import { Cart } from './components/models/Cart';
import { CardBasket } from './components/views/CardBasket';
import { Header } from './components/views/Header';
import { OrderForm } from './components/views/OrderForm';
import { Customer } from './components/models/Customer';
import { ContactsForm } from './components/views/ContactsForm';
import { Success } from './components/views/Success';
import { IOrderResponse } from './types';

const events = new EventEmitter();

const api = new Api(API_URL);

const orderModel = new LarekApi(api);

const productsModel = new Catalog(events);

const cart = new Cart(events);

const customer = new Customer(events);

const modal = new Modal(events, ensureElement<HTMLElement>('.modal'));

const preview = new CardPreview(events, cloneTemplate<HTMLElement>('#card-preview'));

const basket = new Basket(events, cloneTemplate<HTMLElement>('#basket'));

const header = new Header(events, ensureElement<HTMLElement>('.header'));

const orderForm = new OrderForm(events, cloneTemplate<HTMLFormElement>('#order'));

const contactsForm = new ContactsForm(events, cloneTemplate<HTMLFormElement>('#contacts'));

const success = new Success(cloneTemplate<HTMLElement>('#success'), () => {
  modal.close();
  productsModel.selectedProduct = null;
});

const apiArr = orderModel.getProduct();

apiArr.then(result => {
  productsModel.products = result.items;
}).catch(e => {
  console.error(`Ошибка загрузки`, e);
})

function renderPreview(item: IProduct) {
  const buttonDisabled = item.price === null;
  const inCart = cart.hasItem(item.id);
  const buttonText = buttonDisabled ? 'Недоступно' : inCart ? 'Удалить из корзины' : 'Купить';
  return preview.render({
    title: item.title,
    price: item.price,
    category: item.category,
    image: item.image,
    text: item.description,
    buttonDisabled,
    buttonText,
  });
}

function renderBasket() {
  const buttonDisabled = cart.items.length <= 0;
  const basketProducts = cart.items.map((item, id) =>
    new CardBasket(events, cloneTemplate<HTMLElement>('#card-basket'), () => cart.removeItem(item))
      .render({
        title: item.title,
        price: item.price,
        index: id + 1,
      }));
  return basket.render({
    list: basketProducts,
    price: cart.getPrice(),
    buttonDisabled
  })
}

function formOrederRender() {
  const userInformation = customer.getInfo();
  const errors = customer.validator();
  orderForm.render({
    payment: userInformation.payment,
    address: userInformation.address,
    errors: errors.address || errors.payment,
    valid: !Boolean(errors.address || errors.payment)
  })
}

function formContactsRender() {
  const userInformation = customer.getInfo();
  const errors = customer.validator();
  contactsForm.render({
    email: userInformation.email,
    phone: userInformation.phone,
    errors: errors.email || errors.phone,
    valid: !Boolean(errors.email || errors.phone)
  })
}

const gallery = new Gallery(ensureElement<HTMLElement>('.gallery'));

events.on('catalog:changed', () => {
  const products = productsModel.products.map(item => 
    new CardCatalog(events, cloneTemplate<HTMLElement>('#card-catalog'), () => events.emit('card:selected', item)
    ).render({
        title: item.title,
        price: item.price,
        image: item.image,
        category: item.category,
      })
  );
  gallery.render({catalog: products})
});

events.on('card:selected', (item: IProduct) => {
  productsModel.selectedProduct = item;
});

events.on('catalog:selected', (item: IProduct) => {
  modal.render({
    content: renderPreview(item)
  });
})

events.on('modal:closed', () => {
  productsModel.selectedProduct = null;
})

events.on('basket:opened', () => {
  productsModel.selectedProduct = null;
  modal.render({ content: renderBasket() })
})

events.on('card:action', () => {
  if(!productsModel.selectedProduct) {
    return;
  }
  if(cart.hasItem(productsModel.selectedProduct.id)){
    cart.removeItem(productsModel.selectedProduct);
  }else{
    cart.addItem(productsModel.selectedProduct);
  }
  modal.close();
  productsModel.selectedProduct = null;
})

events.on('cart:changed', () => {
  header.render({
    counter: cart.getCount()
  })
  renderBasket();
})

events.on('basket:arranged', () => {
  modal.render({
    content: orderForm.render()
  })
})

events.on('info:changed', () => {
  formOrederRender();
  formContactsRender();
});

events.on('order:changed', (item: {field: string, value: string}) => {
  if(item.field === 'payment'){
    customer.setInfo({payment: item.value as TPayment})
  }
  if(item.field === 'address'){
    customer.setInfo({address: item.value as TPayment})
  }
})

events.on('contacts:changed', (item: {field: string, value: string}) => {
  if(item.field === 'email'){
    customer.setInfo({email: item.value as TPayment})
  }
  if(item.field === 'phone'){
    customer.setInfo({phone: item.value as TPayment})
  }
})

events.on('order:submitted', () => {
  modal.render({
    content: contactsForm.render()
  })
})

events.on('contacts:submitted', () => {
  const user = customer.getInfo();
  const order: IOrder = {
    ...user,
    items: cart.items.map(item => item.id),
    total: cart.getPrice()
  }

  orderModel.postOrder(order).then((response: IOrderResponse) => {
    modal.render({
      content: success.render({
        total: response.total
      })
    })
    cart.clearCart();
    customer.clearInfo();
  })
  .catch(e => {
    console.error(`Ошибка оформления`, e);
  })
});