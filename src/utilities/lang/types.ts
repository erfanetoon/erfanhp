type TGlobal =
    | "fullName"
    | "birthday"
    | "location"
    | "jobTitle"
    | "downloadResume"
    | "englishResume"
    | "persianResume";

export type TPhrases = {
    global: Record<TGlobal, string>;
};

export type TPhrasesWords = {
    global: TGlobal;
};

export type TWords = TGlobal;

export type TLangs = "fa" | "en";
