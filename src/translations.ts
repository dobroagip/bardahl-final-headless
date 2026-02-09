
import { Language } from './types';

export const translations: Record<Language, any> = {
  uk: {
    nav: {
      home: 'Головна',
      shop: 'Каталог',
      selector: 'Підбір оливи',
      cart: 'Кошик',
      checkout: 'Оформлення',
      blog: 'Блог',
      contacts: 'Контакти',
      delivery_payment: 'Оплата та доставка',
      legal: 'Юридична інформація'
    },
    callback: {
      btn: 'Зворотний дзвінок',
      title: 'Замовити дзвінок',
      desc: 'Залиште ваші контакти, і ми зателефонуємо вам найближчим часом.',
      name: "Ваше ім'я",
      phone: 'Номер телефону',
      email: 'Email (необов\'язково)',
      submit: 'ПЕРЕДЗВОНІТЬ МЕНІ',
      success: 'Дякуємо! Менеджер зв\'яжеться з вами.'
    },
    hero: {
      subtitle: 'Світові легендарні оливи з 1939 року',
      title: 'ПЕРЕМАГАЙ ТЕХНОЛОГІЧНО',
      desc: 'Легендарні присадки та оливи з формулою Polar Plus та Fullerene C60. Зменшуй тертя, збільшуй потужність.',
      btn_catalog: 'ПЕРЕЙТИ В КАТАЛОГ',
      btn_tech: 'НАШІ ТЕХНОЛОГІЇ',
    },
    cart: {
      title: 'Ваш кошик',
      empty: 'Кошик порожній',
      back_to_shop: 'ПЕРЕЙТИ ЗА ПОКУПКАМИ',
      summary: 'Разом до сплати',
      btn_checkout: 'ОФОРМИТИ ЗАМОВЛЕННЯ',
      remove: 'Видалити',
    },
    checkout: {
      title: 'Оформлення замовлення',
      contact_info: 'Контактні дані',
      name: "Ім'я та Прізвище",
      phone: 'Номер телефону',
      email: 'Email (необов\'язково)',
      delivery: 'Доставка',
      city: 'Місто',
      np_branch: 'Відділення Нової Пошти',
      payment: 'Оплата',
      pay_on_receive: 'Оплата при отриманні',
      pay_card: 'Оплата картою (LiqPay)',
      pay_invoice: 'Безготівковий розрахунок (для юр. осіб)',
      summary: 'Ваше замовлення',
      place_order: 'ПІДТВЕРДИТИ ЗАМОВЛЕННЯ',
    },
    contacts: {
      title: 'Контакти',
      subtitle: 'Ми завжди на зв\'язку',
      address: 'Адреса',
      work_hours: 'Графік роботи',
      form_title: 'Зворотній зв\'язок',
      form_name: 'Ваше ім\'я',
      form_email: 'Ваш Email (необов\'язково)',
      form_message: 'Повідомлення',
      form_submit: 'Надіслати',
      success_msg: 'Дякуємо! Ваше повідомлення надіслано.'
    },
    common: {
      free_shipping: 'БЕЗКОШТОВНА ДОСТАВКА ВІД 3000 ГРН',
      buy: 'КУПИТИ',
      in_stock: 'В НАЯВНОСТІ',
      guarantee: 'ГАРАНТІЯ ЯКОСТІ',
      fast_delivery: 'ШВИДКА ДОСТАВКА',
      read_more: 'Читати далі'
    }
  },
  ru: {
    nav: {
      home: 'Главная',
      shop: 'Каталог',
      selector: 'Подбор масла',
      cart: 'Корзина',
      checkout: 'Оформление',
      blog: 'Блог',
      contacts: 'Контакты',
      delivery_payment: 'Оплата и доставка',
      legal: 'Юридическая информация'
    },
    callback: {
      btn: 'Обратный звонок',
      title: 'Заказать звонок',
      desc: 'Оставьте ваши контакты, и мы перезвоним вам в ближайшее время.',
      name: 'Ваше имя',
      phone: 'Номер телефона',
      email: 'Email (необязательно)',
      submit: 'ПЕРЕЗВОНИТЕ МНЕ',
      success: 'Спасибо! Менеджер свяжется с вами.'
    },
    hero: {
      subtitle: 'Мировые легендарные масла с 1939 года',
      title: 'ПОБЕЖДАЙ ТЕХНОЛОГИЧНО',
      desc: 'Легендарные присадки и масла с формулой Polar Plus и Fullerene C60. Снижай трение, увеличивай мощность.',
      btn_catalog: 'ПЕРЕЙТИ В КАТАЛОГ',
      btn_tech: 'НАШИ ТЕХНОЛОГИИ',
    },
    cart: {
      title: 'Ваша корзина',
      empty: 'Корзина пуста',
      back_to_shop: 'ПЕРЕЙТИ ЗА ПОКУПКАМИ',
      summary: 'Итого к оплате',
      btn_checkout: 'ОФОРМИТЬ ЗАКАЗ',
      remove: 'Удалить',
    },
    checkout: {
      title: 'Оформление заказа',
      contact_info: 'Контактные данные',
      name: 'Имя и Фамилия',
      phone: 'Номер телефона',
      email: 'Email (необязательно)',
      delivery: 'Доставка',
      city: 'Город',
      np_branch: 'Отделение Новой Почты',
      payment: 'Оплата',
      pay_on_receive: 'Оплата при получении',
      pay_card: 'Оплата картой (LiqPay)',
      pay_invoice: 'Безналичный расчет (для юр. лиц)',
      summary: 'Ваш заказ',
      place_order: 'ПОДТВЕРДИТЬ ЗАКАЗ',
    },
    contacts: {
      title: 'Контакты',
      subtitle: 'Мы всегда на связи',
      address: 'Адрес',
      work_hours: 'График работы',
      form_title: 'Обратная связь',
      form_name: 'Ваше имя',
      form_email: 'Ваш Email (необязательно)',
      form_message: 'Сообщение',
      form_submit: 'Отправить',
      success_msg: 'Спасибо! Ваше сообщение отправлено.'
    },
    common: {
      free_shipping: 'БЕСПЛАТНАЯ ДОСТАВКА ОТ 3000 ГРН',
      buy: 'КУПИТЬ',
      in_stock: 'В НАЛИЧИИ',
      guarantee: 'ГАРАНТИЯ КАЧЕСТВА',
      fast_delivery: 'БЫСТРАЯ ДОСТАВКА',
      read_more: 'Читать далее'
    }
  }
};
