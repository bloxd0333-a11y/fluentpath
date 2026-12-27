import type { Lesson } from "../types";
import type { ExtraCourse } from "./build";
import { daily } from "./daily";
import { ielts } from "./ielts";
import { natural } from "./natural";
import { opic } from "./opic";
import { stories } from "./stories";
import { toeic } from "./toeic";
import { work } from "./work";

const all = [toeic, opic, ielts, daily, work, natural, stories];

export const extraCourses: ExtraCourse[] = all.map((c) => c.course);
export const extraCourseLessons: Lesson[] = all.flatMap((c) => c.lessons);
