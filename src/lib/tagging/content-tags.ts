import { z } from "zod";

/** 관심사 태그. 취향 입력 화면의 관심사 선택지와 같은 값을 씁니다. */
export const INTERESTS = [
  "k_culture",
  "history",
  "food",
  "shopping",
  "nature",
  "night_view",
  "experience",
] as const;

export const SEASONS = ["spring", "summer", "autumn", "winter"] as const;

export const TIMES_OF_DAY = ["morning", "afternoon", "evening", "night"] as const;

/** unknown은 콘텐츠만으로 실내·외를 판단할 수 없을 때 씁니다. */
export const PLACE_SETTINGS = ["indoor", "outdoor", "mixed", "unknown"] as const;

/** 콘텐츠(여행지) 하나에 붙는 메타태그. LLM 응답 형식으로도 사용합니다. */
export const contentTagsSchema = z.object({
  /** 성향 키워드. 맞는 것이 없으면 빈 배열 */
  interests: z.array(z.enum(INTERESTS)),
  /** 시의성(계절). 특정 계절에 매이지 않으면 빈 배열 */
  seasons: z.array(z.enum(SEASONS)),
  /** 시의성(시간대). 특정 시간대에 매이지 않으면 빈 배열 */
  timesOfDay: z.array(z.enum(TIMES_OF_DAY)),
  /** 실내·외 구분 */
  setting: z.enum(PLACE_SETTINGS),
});

export type ContentTags = z.infer<typeof contentTagsSchema>;
