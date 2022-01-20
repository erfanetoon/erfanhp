type TGlobal = "title";

export type TPhrases = {
    global: Record<TGlobal, string>;
};

export type TPhrasesWords = {
    global: TGlobal;
};

export type TWords = TGlobal;

export type TLangs = "fa" | "en";
