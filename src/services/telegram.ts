export const sendCallbackNotification = async (name: string, phone: string) => {
 const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;

  const message = `🏁 [BARDAHL-UKRAINE]\n\n👤 Ім'я: ${name}\n📞 Тел: ${phone}`;

  try {
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Ошибка Telegram:', errorData.description);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Ошибка сети:', error);
    return false;
  }
};