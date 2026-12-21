/**
 * 여행 서비스 전반에서 함께 쓰는 타입.
 * 취향 입력 폼과 코스 생성 기능이 이 타입을 기준으로 데이터를 주고받습니다.
 */

/** 사용자가 입력하는 여행 취향 */
export interface TravelPreference {
  /** 여행 지역 (예: "제주", "부산") */
  region: string;
  /** 여행 시작일 (YYYY-MM-DD) */
  startDate: string;
  /** 여행 종료일 (YYYY-MM-DD) */
  endDate: string;
  /** 1인 기준 총예산 (원) */
  budget: number;
  /** 관심사 (예: "맛집", "자연", "카페") */
  interests: string[];
}

/** 코스에 들어가는 방문지 하나 */
export interface Place {
  name: string;
  category: string;
  /** 머무는 시간 (분) */
  durationMinutes: number;
  description?: string;
}

/** 하루치 코스 */
export interface DayPlan {
  /** 여행 n일차 (1부터 시작) */
  day: number;
  date: string;
  places: Place[];
}

/** 생성된 전체 여행 코스 */
export interface TravelCourse {
  preference: TravelPreference;
  days: DayPlan[];
}
