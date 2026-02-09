
import React from 'react';
import { Language } from '@/types';
import { translations } from '@/translations';

export const PaymentShippingPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang];
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-oswald font-bold mb-8 uppercase">{t.nav.delivery_payment}</h1>
      <div className="bg-white p-8 rounded-3xl shadow-sm border prose prose-sm max-w-none">
        <h2 className="text-xl font-bold mb-4">{lang === 'uk' ? 'Доставка' : 'Доставка'}</h2>
        <p className="mb-4">
          {lang === 'uk' 
            ? 'Ми здійснюємо доставку по всій території України службою "Нова Пошта". Відправлення здійснюються щодня при оформленні замовлення до 16:00.' 
            : 'Мы осуществляем доставку по всей территории Украины службой "Новая Почта". Отправки осуществляются ежедневно при оформлении заказа до 16:00.'}
        </p>
        <ul className="list-disc pl-5 mb-6">
          <li>{lang === 'uk' ? 'У відділення "Нова Пошта"' : 'В отделение "Новая Почта"'}</li>
          <li>{lang === 'uk' ? 'Адресна доставка кур\'єром' : 'Адресная доставка курьером'}</li>
          <li>{lang === 'uk' ? 'Поштомати' : 'Почтоматы'}</li>
        </ul>
        
        <h2 className="text-xl font-bold mb-4">{lang === 'uk' ? 'Оплата' : 'Оплата'}</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-bold">{lang === 'uk' ? 'Накладений платіж' : 'Наложенный платеж'}</h3>
            <p>{lang === 'uk' ? 'Оплата готівкою або карткою при отриманні у відділенні.' : 'Оплата наличными или картой при получении в отделении.'}</p>
          </div>
          <div>
            <h3 className="font-bold">{lang === 'uk' ? 'Онлайн оплата' : 'Онлайн оплата'}</h3>
            <p>{lang === 'uk' ? 'Оплата картками Visa/MasterCard через захищену систему LiqPay.' : 'Оплата картами Visa/MasterCard через защищенную систему LiqPay.'}</p>
          </div>
          <div>
            <h3 className="font-bold">{lang === 'uk' ? 'Безготівковий розрахунок' : 'Безналичный расчет'}</h3>
            <p>{lang === 'uk' ? 'Для юридичних осіб. Після замовлення менеджер надішле рахунок-фактуру.' : 'Для юридических лиц. После заказа менеджер отправит счет-фактуру.'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const LegalPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = translations[lang];
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-oswald font-bold mb-8 uppercase">{t.nav.legal}</h1>
      <div className="bg-white p-8 rounded-3xl shadow-sm border prose prose-sm max-w-none">
        <h2 className="text-xl font-bold mb-4">{lang === 'uk' ? 'Договір публічної оферти' : 'Договор публичной оферты'}</h2>
        <p className="mb-4">Цей документ є публічною пропозицією Продавця укласти договір купівлі-продажу товарів...</p>
        
        <h2 className="text-xl font-bold mb-4">{lang === 'uk' ? 'Політика конфіденційності' : 'Политика конфиденциальности'}</h2>
        <p className="mb-4">Ми поважаємо ваші персональні дані та використовуємо їх лише для обробки замовлень...</p>
        
        <h2 className="text-xl font-bold mb-4">{lang === 'uk' ? 'Юридичні реквізити' : 'Юридические реквизиты'}</h2>
        <div className="bg-gray-50 p-4 rounded-xl">
          <p>ТОВ "БАРДАЛЬ УКРАЇНА"</p>
          <p>ЄДРПОУ: 12345678</p>
          <p>ІПН: 123456789012</p>
          <p>Р/р: UA000000000000000000000000000</p>
        </div>
      </div>
    </div>
  );
};

interface InfoPagesProps {
  activeTab: 'shipping' | 'privacy' | 'terms';
  lang: Language;
}

const InfoPages: React.FC<InfoPagesProps> = ({ activeTab, lang }) => {
  if (activeTab === 'shipping') {
    return <PaymentShippingPage lang={lang} />;
  }
  return <LegalPage lang={lang} />;
};

export default InfoPages;
