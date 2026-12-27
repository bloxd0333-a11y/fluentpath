import { buildLevel } from "./build";
import { lettersAndSounds } from "./u01-03";
import { firstWords } from "./u04-08";
import { firstSentences } from "./u09-14";
import { everydayLife } from "./u15-20";

/** Level A0: 20 units of 15 lessons for learners who have never met English. */
export const { units: starterUnits, lessons: starterLessons, vocab: starterVocab } = buildLevel([...lettersAndSounds, ...firstWords, ...firstSentences, ...everydayLife]);
