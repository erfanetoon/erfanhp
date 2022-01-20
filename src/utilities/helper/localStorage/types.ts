export type TLocalStorageItems =
    | "token"
    | "lang"
    | "baseData"
    | "baseDataUpdateTime";

export interface ILocalStorageItems extends Record<TLocalStorageItems, any> {
    token: string;
    lang: string;
    baseData: {};
    baseDataUpdateTime: number;
}
