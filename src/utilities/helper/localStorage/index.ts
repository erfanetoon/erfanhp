import { TLocalStorageItems } from "./types";

export const setItem = (key: TLocalStorageItems, value: any): void => {
    const data: string =
        typeof value === "string" ? value : JSON.stringify(value);

    if (typeof window !== "undefined") {
        localStorage.setItem(key, data);
    }
};

export const getItem = (key: TLocalStorageItems): string | null => {
    if (typeof window !== "undefined") {
        const localStorageValue: string | null = localStorage.getItem(key);

        if (!localStorageValue) {
            return null;
        }

        let data: string | null;

        try {
            data = JSON.parse(localStorageValue);
        } catch {
            data = localStorageValue;
        }

        return data;
    } else {
        return null;
    }
};

export const removeItem = (key: TLocalStorageItems): void => {
    if (typeof window !== "undefined") {
        localStorage.removeItem(key);
    }
};

export const clearLocalStorage = (): void => {
    if (typeof window !== "undefined") {
        localStorage.clear();
    }
};
