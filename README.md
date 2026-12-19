# Проектная работа "Веб-ларек"

Стек: HTML, SCSS, TS, Vite

Структура проекта:
- src/ — исходные файлы проекта
- src/components/ — папка с JS компонентами
- src/components/base/ — папка с базовым кодом

Важные файлы:
- index.html — HTML-файл главной страницы
- src/types/index.ts — файл с типами
- src/main.ts — точка входа приложения
- src/scss/styles.scss — корневой файл стилей
- src/utils/constants.ts — файл с константами
- src/utils/utils.ts — файл с утилитами

## Установка и запуск
Для установки и запуска проекта необходимо выполнить команды

```
npm install
npm run dev
```

или

```
yarn
yarn dev
```
## Сборка

```
npm run build
```

или

```
yarn build
```
# Интернет-магазин «Web-Larёk»
«Web-Larёk» — это интернет-магазин с товарами для веб-разработчиков, где пользователи могут просматривать товары, добавлять их в корзину и оформлять заказы. Сайт предоставляет удобный интерфейс с модальными окнами для просмотра деталей товаров, управления корзиной и выбора способа оплаты, обеспечивая полный цикл покупки с отправкой заказов на сервер.

## Архитектура приложения

Код приложения разделен на слои согласно парадигме MVP (Model-View-Presenter), которая обеспечивает четкое разделение ответственности между классами слоев Model и View. Каждый слой несет свой смысл и ответственность:

Model - слой данных, отвечает за хранение и изменение данных.  
View - слой представления, отвечает за отображение данных на странице.  
Presenter - презентер содержит основную логику приложения и  отвечает за связь представления и данных.

Взаимодействие между классами обеспечивается использованием событийно-ориентированного подхода. Модели и Представления генерируют события при изменении данных или взаимодействии пользователя с приложением, а Презентер обрабатывает эти события используя методы как Моделей, так и Представлений.

### Базовый код

#### Класс Component
Является базовым классом для всех компонентов интерфейса.
Класс является дженериком и принимает в переменной `T` тип данных, которые могут быть переданы в метод `render` для отображения.

Конструктор:  
`constructor(container: HTMLElement)` - принимает ссылку на DOM элемент за отображение, которого он отвечает.

Поля класса:  
`container: HTMLElement` - поле для хранения корневого DOM элемента компонента.

Методы класса:  
`render(data?: Partial<T>): HTMLElement` - Главный метод класса. Он принимает данные, которые необходимо отобразить в интерфейсе, записывает эти данные в поля класса и возвращает ссылку на DOM-элемент. Предполагается, что в классах, которые будут наследоваться от `Component` будут реализованы сеттеры для полей с данными, которые будут вызываться в момент вызова `render` и записывать данные в необходимые DOM элементы.  
`setImage(element: HTMLImageElement, src: string, alt?: string): void` - утилитарный метод для модификации DOM-элементов `<img>`


#### Класс Api
Содержит в себе базовую логику отправки запросов.

Конструктор:  
`constructor(baseUrl: string, options: RequestInit = {})` - В конструктор передается базовый адрес сервера и опциональный объект с заголовками запросов.

Поля класса:  
`baseUrl: string` - базовый адрес сервера  
`options: RequestInit` - объект с заголовками, которые будут использованы для запросов.

Методы:  
`get(uri: string): Promise<object>` - выполняет GET запрос на переданный в параметрах ендпоинт и возвращает промис с объектом, которым ответил сервер  
`post(uri: string, data: object, method: ApiPostMethods = 'POST'): Promise<object>` - принимает объект с данными, которые будут переданы в JSON в теле запроса, и отправляет эти данные на ендпоинт переданный как параметр при вызове метода. По умолчанию выполняется `POST` запрос, но метод запроса может быть переопределен заданием третьего параметра при вызове.  
`handleResponse(response: Response): Promise<object>` - защищенный метод проверяющий ответ сервера на корректность и возвращающий объект с данными полученный от сервера или отклоненный промис, в случае некорректных данных.

#### Класс EventEmitter
Брокер событий реализует паттерн "Наблюдатель", позволяющий отправлять события и подписываться на события, происходящие в системе. Класс используется для связи слоя данных и представления.

Конструктор класса не принимает параметров.

Поля класса:  
`_events: Map<string | RegExp, Set<Function>>)` -  хранит коллекцию подписок на события. Ключи коллекции - названия событий или регулярное выражение, значения - коллекция функций обработчиков, которые будут вызваны при срабатывании события.

Методы класса:  
`on<T extends object>(event: EventName, callback: (data: T) => void): void` - подписка на событие, принимает название события и функцию обработчик.  
`emit<T extends object>(event: string, data?: T): void` - инициализация события. При вызове события в метод передается название события и объект с данными, который будет использован как аргумент для вызова обработчика.  
`trigger<T extends object>(event: string, context?: Partial<T>): (data: T) => void` - возвращает функцию, при вызове которой инициализируется требуемое в параметрах событие с передачей в него данных из второго параметра.

## Данные
Содержит описание основных сущностей, используемых в приложении.

### Интерфейсы данных

#### Товар (IProduct)
Описывает карточку товара, получаемую с сервера.

```
interface IProduct {
  id: string; - уникальный идентефикатор продукта
  description: string; - описание продукта
  image: string; - картинка товара
  title: string; - название товара
  category: string; - категория товара
  price: number | null; - стоимость товара
}
```

#### Покупатель (IBuyer)
Описывает данные пользователя, для отправки на сервер.

```
interface IBuyer {
  payment: TPayment; - способ оплаты
  email: string; - электронная почта покупателя
  phone: string; - номер телефона покупателя
  address: string; - адрес доставки покупателя
}
```

#### Заказ (IOrder)
Описывает данные пользователя и выбранные им товары для отправки на сервер.

```
interface IOrder extends IBuyer {
    items: string[];
    total: number;
}
```

#### Ответ каталога (IProductResponse)
Описывает данные каталога, которые вернет сервер

```
interface IProductResponse {
    total: number; - количество товаров
    items: IProduct[]; - массив товаров
}
```

#### Ответ заказа(IOrderResponse)
Описывает данные, которые вернет сервер после отправки заказа.

```
export interface IOrderResponse {
    id: string; - идентефикатор заказа
    total: number; - общую стоимость товаров
}
```

### Модули данных

#### Каталог товаров
Отвечает за хранение и отображение информации о товаре.

Поля класса:  
`_products!: IProduct[]` - массив товаров.  
`selectedProduct: IProduct | null` - выбранный товар.

Методы класса:
`set products(products: IProduct[])` - сохранение массива всех товаров.  
`get products(): IProduct[]` - возвращает массив всех товаров.  
`getProductById(id: string): IProduct | undefined` - получение одного товара по id.  
`set selectedProduct(product: IProduct): void` - сохранение выбранного товара для отображения.  
`get selectedProduct(): IProduct | null` - получение товара для подробного отображения.  

#### Корзина
Отвечает за хранение и отображение выбранных пользователем товаров.

Поля класса:  
`items: IProduct[]` - массив выбранных для покупки товаров.

Методы класса:  
`clearCart(): void` - очистка корзины.  
`get items(): IProduct[]` - получение массива выбранных товаров.  
`addItem(product: IProduct): void` - добавление товара в массив корзины.  
`removeItem(product: IProduct): void` - удаление товара из массива корзины.  
`getPrice(): number` - получение общей стоимости всех товаров в корзине.  
`getCount(): number` - получение количества товаров в корзине.  
`hasItem(id: string): boolean` - проверка наличия товара в корзине по его id.  

#### Покупатель
Отвечает за хранение и валидацию данных покупателя.
Типы:
`type TPayment = 'card' | 'cash' | '';` - тип для способов оплаты.

Поля класса:  
`payment: TPayment` - способ оплаты.  
`address: string` - адрес.  
`email: string` - электронная почта.  
`phone: string` - номер телефона.  

Методы класса:  
`validator(name: string): {isValid: boolean, error?: string}` - проверка корректности данных.  
`setInfo({payment?: 'card' | 'cash' | '', address?: string, email?: string, phone?: string}): void` - сохранение данных в модели.  
`getInfo(): {payment: string, address: string, email: string, phone: string}` - получение всех данных.  
`clearInfo(): void` - очистка полей.

### Слой коммуникации

#### Запросы к серверу

Поля класса:  
`api: Api` - класс хранит внутри себя обьект класса Api.

Конструктор:  
```
constructor(api: Api) {
  this.api = api}` - сохраняем ссылку на класс.
```

Методы класса:  
`getProduct(): Promise<IProductResponse>` - получение с сервера объекта с массивом товаров.
`postOrder(order: IOrder): Promise<IOrderResponse>` - передача данных серверу и получение ответа.

## Слой представления
Содержит описание основных сущностей, используемых в отображении данных.

### Интерфейсы представления  

#### Заголовок (IHeader)  
Описывает количество товаров в корзине.  

```
interface IHeader {
  counter: number; - счетчик товаров в корзине
}
```

#### Заголовок (IGallery)  
Описывает каталог товаров на главной странице.  

```
interface IGallery {
  catalog: HTMLElement[]; - каталог товаров на странице
}
```

#### Модальное окно (IModal)  
Описывает информацию, отображаемую в модальном окне.  

```
interface IModal {
  content: HTMLElement; - контент для модального окна
}
```

#### Успешная покупка (ISuccess)  
Описывает информацию, отображаемую при успешном списании.  

```
interface ISuccess {
  total: number; - количество списанных синапсов
}
```

#### Родительский тип карточек (IBaseCard)  
Описывает общую информацию для товаров.  

```
interface IBaseCard {
  title: string; - название товара
  price: number | null; - цена товара
}
```

#### Карточка товара каталога (ICardCatalog)  
Описывает информацию о товаре в каталоге.  

```
interface ICardCatalog{
  category: string; - категория товара
  image: string; - изображение товара
}
```

#### Карточка товара (ICardPreview)  
Описывает полную информацию о товаре.  

```
interface ICardPreview{
  category: string; - категория товара
  image: string; - изображение товара
  text: string; - описание товара
  buttonText: string; - текст кнопки
  buttonDisabled: boolean; - состояние кнопки
}
```

#### Карточка товара корзины (ICardBasket)  
Описывает краткую информацию о товаре в корзине.  

```
interface ICardBasket{
  index: number; - индекс товара в корзине
}
```

#### Корзина (IBasket)  
Описывает информацию о корзине.  

```
interface IBasket {
  list: HTMLElement[]; - список товаров
  price: number; - итоговая стоимость корзины
}
```

#### Родительский тип форм (IForm)  
Описывает общую информацию для обоих форм.  

```
interface IForm {  
  errors?: string; - ошибки  
  valid: boolean;
}
```

#### Заказ (IOrderForm)  
Описывает информацию о заказе.  

```
interface IOrderForm {  
  payment: TPayment; - способ оплаты  
  address: string; - адрес  
}
```

#### Контакты (IContactsForm)  
Описывает информацию о контактах.  

```
interface IContactsForm {
  email: string; - почта
  phone: string; - телефон
}
```

### Модули представления  

#### Header extends Component<IHeader>  
Отвечает за отображение счетчика товаров корзины  

Конструктор:  
`constructor(events: IEvents, container: HTMLElement)` - принимает брокер событий и корневой элемент шапки  

Поля класса:  
`basketButton: HTMLButtonElement` - кнопка открытия корзины  
`counterElement: HTMLElement` - количество товаров  

Методы класса:  
`set counter (value: number)` - записывает количество в счетчик  

#### Gallery extends Component<IGallery>  
Отвечает за отображение товаров в каталоге  

Конструктор:  
`constructor(container: HTMLElement)` - принимает корневой элемент галереи   

Поля класса:  
`catalogElement: HTMLElement` - контейнер карточек  

Методы класса:  
`set catalog(items: HTMLElement[])` - записывает список карточек

#### Modal extends Component<IModal>  
Отвечает за отображение товаров в каталоге  

Конструктор:  
`constructor(events: IEvents, container: HTMLElement)` - принимает брокер событий и корневой элемент  

Поля класса:  
`closeButton: HTMLButtonElement` - кнопка закрытия модального окна  
`modalContent: HTMLElement` - контент окна  

Методы класса:  
`set content (element: HTMLElement)` - записывает контент модального окна  
`open(): void` - открывает окно  
`close(): void` - закрывает окно  
`render(data: IModal)` - отображает содержимое + открывает окно  

#### Success extends Component<ISuccess>  
Отвечает за отображение модального окна успешного оформления заказа  

Конструктор:  
`constructor(container: HTMLElement, click: () => void)` - принимает контейнер и колбек нажатия  

Поля класса:  
`descriptionElement: HTMLElement` - информация о сумме  
`buttonElement: HTMLButtonElement` - кнопка закрытия  

Методы класса:  
`set total (value: number )` - записывает итоговую сумму  

#### CardBase<T = object> extends Component<IBaseCard & T>  
Описывает общие поля и методы для всех карточек  

Конструктор:  
`constructor(container: HTMLElement)` - принимает корневой элемент карточки

Поля класса:  
`titleElement: HTMLElement` - элемент названия товара  
`priceElement: HTMLElement` - элемент цены товара  

Методы класса:  
`set title(value: string)`  
`set price(value: number | null)`  

#### CardCatalog extends CardBase<ICardCatalog>  
Отвечает за отображение карточки в каталоге  

Конструктор:  
`constructor(events: IEvents, container: HTMLElement, onClick: () => void)` - принимает брокер, контейнер и колбэк клика по карточке  

Поля класса:  
`categoryElement: HTMLElement` - элемент категории товара  
`imageElement: HTMLImageElement` - элемент изображения товара  

Методы класса:  
`set category(value: string)`  
`set image (value: string)`  

#### CardPreview extends CardBase<ICardPreview>  
Отвечает за превью отобржение карточки  

Конструктор:  
`constructor(events: IEvents, container: HTMLElement)` - принимает брокер и контейнер

Поля класса:  
`categoryElement: HTMLElement` - элемент категории товара  
`imageElement: HTMLImageElement` - элемент изображения товара  
`textElement: HTMLElement` - элемент описания товара  
`buttonElement: HTMLButtonElement` - элемент кнопки  

Методы класса:  
`set category(value: string)` 
`set image (value: string)`  
`set text (value: string)`
`set buttonText(value: string)`
`set buttonDisabled(value: boolean)`

#### CardBasket extends CardBase<ICardBasket>  
Отвечает за оотбражение карточки в корзине  

Конструктор:  
`constructor(events: IEvents, container: HTMLElement, removeCard: () => void)` - принимает брокер, контейнер и колбэк удаления

Поля класса:  
`indexElement: HTMLElement ` - элемент id товара  
`buttonElement: HTMLButtonElement` - элемент кнопки  

Методы класса:  
`set index(value: number)`  

#### Basket extends Component<IBasket>  
Отвечает за отображение корзины  

Конструктор:  
`constructor(events: IEvents, container: HTMLElement)` - принимает брокер и контейнер корзины  

Поля класса:  
`listElement: HTMLElement` - список товаров  
`priceElement: HTMLElement` - стоимость корзины  
`buttonElement: HTMLButtonElement` - элемент кнопки  

Методы класса:  
`set list (items: HTMLElement[]) `  
`set price (val: number)`  


#### BaseForm<T = object> extends Component<IBaseForm & T>  
Описывает общие элементы и методы форм  

Конструктор:  
`constructor(events: IEvents, container: HTMLElement, eventName: string)` - принимает брокер, корневой элемент формы и имя события  

Поля класса:  
`formElement: HTMLFormElement` - элемент формы  
`buttonElement: HTMLButtonElement` - кнопка отправки  
`errorsElement: HTMLElement` - элемент ошибок  

Методы класса:  
`set errors(value: string)`  
`set valid(value: boolean)`  

#### OrderForm extends BaseForm<IOrderForm>  
Описывает общие элементы и методы форм  

Конструктор:
`constructor(events: IEvents, container: HTMLElement)` - принимает бркер и контейнер формы

Поля класса:  
`cardButton: HTMLButtonElement ` - кнопка безнала  
`cashButton: HTMLButtonElement ` - кнопка налички  
`addressElement: HTMLInputElement ` - элемент адреса  

Методы класса:  
`set payment(value: TPayment)` - записьспособа оплаты  
`set address(value: string)` - запись адреса  

#### ContactsForm extends BaseForm<IContactsForm>  
Описывает общие элементы и методы форм  

Конструктор:
`constructor(events: IEvents, container: HTMLElement)` - принимает бркер и контейнер формы

Поля класса:  
`emailElement: HTMLInputElement` - поле почты  
`phoneElement: HTMLInputElement` - поле номера  

Методы класса:  
`set email(value: string)` - запись почты  
`set phone(value: string)` - запись номера  

## Презентер
отвечает за взаимодействие между слоями Model и View  

### События
`catalog:changed` - обновление каталога товаров на странице  
`card:selected` - открытие описания товара  
`modal:closed` - закрытие модального окна  
`basket:opened` - открытие корзины  
`card:action` - добавление и удаление товара из корзины  
`cart:changed` - отображение содержимого корзины  
`basket:arranged` - открытие первой формы  
`order:changed` - обновление оплаты и адреса  
`contacts:changed` - обновление телефона и почты  
`order:submitted` - отображение второй формы  
`contacts:submitted` - отправка заказа на сервер  

### Методы
`renderPreview(item: IProduct)` - рендерит данные выбранного товара для отображения  
`renderBasket()` - рендерит списое товаров в корзине + общая стоимость  
`formOrederRender()` - рендерит первую форму  
`formContactsRender()` - рендерит вторую форму  