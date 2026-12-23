import type { ContentTags } from "./content-tags";
import type { TaggableContent } from "./tag-content";

/**
 * 태깅 테스트용 샘플. 비짓서울 에디터스픽 "제기동과 청량리, 익숙한 시장 너머 처음 보는 서울"에
 * 나오는 장소를 사실 정보만 요약해 옮겼습니다. 기사 하나에 여러 장소가 있어 장소별로 나눕니다.
 * https://korean.visitseoul.net/editorspicks/2026-GyeongdongMarket/KONjd8ct2
 */
export const SAMPLE_CONTENTS: {
  content: TaggableContent;
  /** 누가 분류해도 같을 태그만 적습니다. 애매한 태그는 넣지 않습니다. */
  expected: { interest: ContentTags["interests"][number]; setting?: ContentTags["setting"] };
}[] = [
  {
    content: {
      name: "홍릉숲",
      category: "수목원",
      description:
        "국립산림과학원 안에 있는 우리나라 최초의 수목원. 나무마다 이름표가 달려 있고 1975년에 심은 키 큰 포플러가 있다. 자유 관람은 화~금 10:00~17:00, 토~일 09:00~17:00.",
    },
    expected: { interest: "nature", setting: "outdoor" },
  },
  {
    content: {
      name: "스타벅스 경동1960점",
      category: "카페",
      description:
        "경동시장 안 옛 경동극장의 상영관을 고쳐 만든 카페. 같은 건물에 LG 전시 공간인 금성전파사가 있다. 매일 09:00~22:00.",
    },
    expected: { interest: "food", setting: "indoor" },
  },
  {
    content: {
      name: "청량리전통시장",
      category: "전통시장",
      description:
        "청량리역 근처의 전통시장. 8천 원 정도에 된장찌개와 보리밥을 푸짐하게 먹을 수 있다. 영업시간은 가게마다 다르다.",
    },
    expected: { interest: "food" },
  },
  {
    content: {
      name: "커피한약방 청량리점",
      category: "카페",
      description:
        "3층짜리 옛 여관을 고쳐 만든 카페. 대표 메뉴는 수정과인가베. 1층은 매일 10:30~21:00, 위층은 20:00까지 연다.",
    },
    expected: { interest: "food", setting: "indoor" },
  },
];
