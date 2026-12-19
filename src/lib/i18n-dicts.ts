import en from "./i18n/en.json";
import ja from "./i18n/ja.json";
import zhHans from "./i18n/zh-Hans.json";
import zhHant from "./i18n/zh-Hant.json";
import de from "./i18n/de.json";
import fr from "./i18n/fr.json";
import es from "./i18n/es.json";
import pt from "./i18n/pt.json";
import it from "./i18n/it.json";
import ru from "./i18n/ru.json";
import vi from "./i18n/vi.json";
import th from "./i18n/th.json";
import id from "./i18n/id.json";
import tr from "./i18n/tr.json";
import hi from "./i18n/hi.json";

type Dict = Record<string, string>;

/** Korean source text → translation, per interface language. Korean itself needs no dictionary. */
export const DICTS: Record<string, Dict> & { en: Dict } = {
  en, ja, "zh-Hans": zhHans, "zh-Hant": zhHant, de, fr, es, pt, it, ru, vi, th, id, tr, hi,
};
