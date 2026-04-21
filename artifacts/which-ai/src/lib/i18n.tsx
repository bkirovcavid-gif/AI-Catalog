import React, { createContext, useContext, useEffect, useState } from "react";

type Language = "en" | "ru" | "tr" | "zh";

type Translations = Record<string, Record<Language, string>>;

const translations: Translations = {
  // Navigation
  "nav.home": { en: "Home", ru: "Главная", tr: "Ana Sayfa", zh: "主页" },
  "nav.submit": { en: "Submit", ru: "Добавить", tr: "Gönder", zh: "提交" },
  "nav.admin": { en: "Admin", ru: "Админ", tr: "Yönetici", zh: "管理" },
  
  // Home
  "home.search_placeholder": { en: "Search AIs...", ru: "Поиск ИИ...", tr: "Yapay zeka ara...", zh: "搜索AI..." },
  "home.all_categories": { en: "All Categories", ru: "Все категории", tr: "Tüm Kategoriler", zh: "所有分类" },
  "home.all_pricing": { en: "All Pricing", ru: "Любая цена", tr: "Tüm Fiyatlar", zh: "所有定价" },
  "home.popular_ais": { en: "Popular AIs", ru: "Популярные ИИ", tr: "Popüler YZ'ler", zh: "热门AI" },
  "home.browse_catalog": { en: "Browse Catalog", ru: "Каталог", tr: "Kataloğa Göz At", zh: "浏览目录" },
  "home.no_results": { en: "No tools found matching your criteria.", ru: "Инструменты не найдены.", tr: "Kriterlerinize uygun araç bulunamadı.", zh: "未找到符合条件的工具。" },
  
  // Pricing
  "pricing.free": { en: "Free", ru: "Бесплатно", tr: "Ücretsiz", zh: "免费" },
  "pricing.freemium": { en: "Freemium", ru: "Условно-бесплатно", tr: "Freemium", zh: "免费增值" },
  "pricing.paid": { en: "Paid", ru: "Платно", tr: "Ücretli", zh: "付费" },

  // Stats
  "stats.total_ais": { en: "Total AIs", ru: "Всего ИИ", tr: "Toplam YZ", zh: "总AI数" },
  "stats.categories": { en: "Categories", ru: "Категории", tr: "Kategoriler", zh: "分类" },
  "stats.free_tools": { en: "Free Tools", ru: "Бесплатные", tr: "Ücretsiz Araçlar", zh: "免费工具" },

  // Submit
  "submit.title": { en: "Submit a Tool", ru: "Добавить инструмент", tr: "Araç Gönder", zh: "提交工具" },
  "submit.description": { en: "Suggest an AI tool to be added to the catalog. We review all submissions.", ru: "Предложите ИИ инструмент. Мы проверяем все заявки.", tr: "Kataloğa eklenmesi için bir YZ aracı önerin. Tüm gönderileri inceliyoruz.", zh: "建议将AI工具添加到目录中。我们会审核所有提交。" },
  "submit.name": { en: "Name", ru: "Название", tr: "İsim", zh: "名称" },
  "submit.website": { en: "Website URL", ru: "Ссылка на сайт", tr: "Web Sitesi", zh: "网站链接" },
  "submit.desc": { en: "Description", ru: "Описание", tr: "Açıklama", zh: "描述" },
  "submit.category": { en: "Category (Optional)", ru: "Категория (Необязательно)", tr: "Kategori (İsteğe Bağlı)", zh: "分类（可选）" },
  "submit.email": { en: "Your Email (Optional)", ru: "Ваш Email (Необязательно)", tr: "E-postanız (İsteğe Bağlı)", zh: "您的邮箱（可选）" },
  "submit.button": { en: "Submit Tool", ru: "Отправить инструмент", tr: "Aracı Gönder", zh: "提交工具" },
  "submit.success": { en: "Thank you for your submission. It is currently pending review.", ru: "Спасибо за заявку. Она ожидает проверки.", tr: "Gönderiniz için teşekkürler. Şu anda inceleme bekliyor.", zh: "感谢您的提交。它目前正在等待审核。" },
  "submit.submit_another": { en: "Submit Another", ru: "Отправить еще", tr: "Başka Gönder", zh: "提交另一个" },

  // Admin
  "admin.login_title": { en: "Admin Access", ru: "Доступ администратора", tr: "Yönetici Erişimi", zh: "管理员访问" },
  "admin.token_placeholder": { en: "Enter access token...", ru: "Введите токен...", tr: "Erişim belirtecini girin...", zh: "输入访问令牌..." },
  "admin.login_button": { en: "Authenticate", ru: "Войти", tr: "Doğrula", zh: "验证" },
  "admin.logout": { en: "Logout", ru: "Выйти", tr: "Çıkış Yap", zh: "登出" },
  "admin.announcements": { en: "Announcements", ru: "Анонсы", tr: "Duyurular", zh: "公告" },
  "admin.submissions": { en: "Submissions", ru: "Заявки", tr: "Gönderiler", zh: "提交" },
  "admin.create_announcement": { en: "Create Announcement", ru: "Создать анонс", tr: "Duyuru Oluştur", zh: "创建公告" },
  "admin.no_announcements": { en: "No announcements yet.", ru: "Нет анонсов.", tr: "Henüz duyuru yok.", zh: "暂无公告。" },
  "admin.no_submissions": { en: "No submissions to review.", ru: "Нет заявок.", tr: "İncelenecek gönderi yok.", zh: "没有要审核的提交。" },
  
  // Footer
  "footer.text": { en: "Curated AI Catalog.", ru: "Каталог ИИ инструментов.", tr: "Özenle Seçilmiş YZ Kataloğu.", zh: "精选AI目录。" }
};

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("which-ai-lang") as Language;
    if (saved && ["en", "ru", "tr", "zh"].includes(saved)) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("which-ai-lang", lang);
  };

  const t = (key: string) => {
    return translations[key]?.[language] || key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return context;
}
