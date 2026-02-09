
# 🚀 Інструкція з деплою та Чек-лист готовності

## 1. Підготовка оточення
Переконайтеся, що на сервері встановлено:
* **Node.js** (версія 18+)
* **Nginx** (конфігурація нижче)
* **SSL** (Certbot / Let's Encrypt) — обов'язково для роботи LiqPay та безпеки.

## 2. Чек-лист перед запуском (Production Readiness)

### SEO та Індексація
- [ ] Перевірити `sitemap.xml`: чи вірний домен вказано в `<loc>`.
- [ ] Перевірити `robots.txt`: чи не закриті важливі сторінки для GoogleBot.
- [ ] Перевірити JSON-LD: валідувати через [Rich Results Test](https://search.google.com/test/rich-results).

### Продуктивність
- [ ] **Зображення**: Всі зображення в `constants.tsx` мають бути замінені з `picsum.photos` на реальні оптимізовані WebP файли з медіа-бібліотеки WordPress.
- [ ] **Кешування**: Налаштувати `FastCGI Cache` або `WP Rocket` на стороні бекенду.
- [ ] **Gzip/Brotli**: Увімкнути стиснення в Nginx для JS та CSS.

### Безпека
- [ ] **CORS**: У плагіні `WP GraphQL CORS` додати адресу вашого фронтенду в `Allowed Origins`.
- [ ] **HTTPS**: Переконатися, що весь контент (включаючи iFrame селектора) завантажується через https.

## 3. Налаштування Nginx (Оптимізоване)

```nginx
server {
    listen 80;
    server_name bardahl.com.ua;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name bardahl.com.ua;

    ssl_certificate /etc/letsencrypt/live/bardahl.com.ua/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/bardahl.com.ua/privkey.pem;

    root /var/www/bardahl-frontend/dist;
    index index.html;

    # SEO Friendly URLs
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Кешування статики
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|webp|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, no-transform";
        access_log off;
    }

    # Захист від Clickjacking (дозволити iFrame для підбору оливи, якщо потрібно)
    add_header X-Frame-Options "SAMEORIGIN";
}
```
