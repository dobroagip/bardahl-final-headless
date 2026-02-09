// Если сайт на Local WP, используйте его локальный домен. 
// ВАЖНО: Локально часто используется http вместо https.
const WOO_URL = "https://gift-to-new.local/wp-json/wc/v3"; 

const CK = "ck_6f5f2f7b2e6b5abb18d273fd5cd4d8b96928422a"; 
const CS = "cs_9b2fc209dee2d953d67966bfbe1e3b46a2695eff";

const getAuthUrl = (endpoint: string) => {
  const separator = endpoint.includes('?') ? '&' : '?';
  return `${WOO_URL}/${endpoint}${separator}consumer_key=${CK}&consumer_secret=${CS}`;
};

// В файле src/services/apiTest.ts

export const testWooConnection = async () => {
  console.log("--- Загрузка всех товаров ---");
  try {
    // Добавляем параметр per_page=100 (максимум для одного запроса в WC API)
    // Если товаров больше 100, можно сделать 100, этого обычно достаточно для каталога
    const response = await fetch(getAuthUrl("products?per_page=100"), { 
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      mode: 'cors'
    });

    if (!response.ok) {
      throw new Error(`Ошибка: ${response.status}`);
    }

    const data = await response.json();
    console.log(`Загружено ${data.length} товаров`); // Проверьте это число в консоли
    
    return { success: true, data };
  } catch (error) {
    console.error("Ошибка API:", error);
    return { success: false, data: [] };
  }
};

export const getWooCategories = async () => {
  try {
    // 1. Отримуємо базовий URL. 
    // Якщо getAuthUrl вже додає ключі через '?', ми маємо додавати параметри через '&'
    const baseAuthUrl = getAuthUrl("products/categories");
    const separator = baseAuthUrl.includes('?') ? '&' : '?';
    const finalUrl = `${baseAuthUrl}${separator}hide_empty=false&per_page=100`;

    const response = await fetch(finalUrl, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      mode: 'cors'
    });

    if (!response.ok) {
      console.error(`Помилка API: ${response.status}`);
      return [];
    }

    const data = await response.json();

    // 2. Безпечне сортування та повернення масиву
    if (Array.isArray(data)) {
      return data.sort((a: any, b: any) => (a.name || "").localeCompare(b.name || ""));
    }

    return [];
  } catch (error) {
    console.error("Критична помилка завантаження категорій:", error);
    return [];
  }
};