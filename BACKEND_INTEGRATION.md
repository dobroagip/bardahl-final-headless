
# 🔌 Інтеграція Фронтенду з WordPress

Цей проект використовує WordPress + WooCommerce як Headless CMS.

## 1. API для Зворотного Дзвінка (Callback)
Форма в `CallbackModal.tsx` зараз працює в демо-режимі. Для реальної роботи:
1. Встановіть плагін **Contact Form 7** або створіть кастомний REST API Endpoint у WordPress.
2. Оновіть функцію `handleSubmit` у `CallbackModal.tsx`:
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const response = await fetch('https://your-wp.com/wp-json/contact-form-7/v1/contact-forms/ID/feedback', {
    method: 'POST',
    body: new FormData(e.target as HTMLFormElement)
  });
  if(response.ok) setSubmitted(true);
};
```

## 2. Підбір Оливи (Oil Selector)
Компонент `OilSelector.tsx` використовує офіційний iFrame Bardahl. 
- **Важливо**: Якщо ваш сайт на HTTPS, iFrame також має бути HTTPS.
- Переконайтеся, що `bardahloils.com` не блокує запити з вашого домену (зазвичай вони дозволені для дистриб'юторів).

## 3. Синхронізація товарів (WPGraphQL)
Фронтенд очікує дані у форматі об'єкта `Product`. При переході з Mock-даних на реальні, переконайтеся, що ви мапите поля GraphQL на інтерфейс `Product` у `types.ts`:
- `databaseId` -> `id`
- `featuredImage.node.sourceUrl` -> `images[0].src`
- `paVolumes` -> `attributes` (для об'єму каністр)
