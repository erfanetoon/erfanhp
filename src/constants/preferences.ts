export const THEME_STORAGE_KEY = "theme";
export const LOCALE_STORAGE_KEY = "locale";

export const readStoredTheme = () => {
    try {
        return localStorage.getItem(THEME_STORAGE_KEY) === "dark";
    } catch {
        return false;
    }
};

export const storeTheme = (isDark: boolean) => {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", isDark);
};

export const readStoredLocale = (): "en" | "fa" | null => {
    try {
        const value = localStorage.getItem(LOCALE_STORAGE_KEY);
        return value === "fa" || value === "en" ? value : null;
    } catch {
        return null;
    }
};

export const storeLocale = (locale: "en" | "fa") => {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
};
