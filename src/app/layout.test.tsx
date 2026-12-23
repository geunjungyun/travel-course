import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import RootLayout, { metadata } from "@/app/layout";

describe("공통 레이아웃", () => {
  // <html>은 테스트용 컨테이너 안에 그릴 수 없어서 문자열로 렌더링한 뒤 파싱합니다.
  const html = renderToStaticMarkup(
    <RootLayout params={Promise.resolve({})}>
      <p>본문</p>
    </RootLayout>,
  );
  const page = new DOMParser().parseFromString(html, "text/html");

  it("문서 언어를 한국어로 지정한다", () => {
    expect(page.documentElement.lang).toBe("ko");
  });

  it("전달받은 페이지 내용을 body 안에 보여준다", () => {
    expect(page.body.innerHTML).toBe("<p>본문</p>");
  });

  it("검색과 탭에 쓰이는 제목과 설명이 있다", () => {
    expect(metadata.title).toBe("여행 코스 추천");
    expect(metadata.description).toBe(
      "취향에 맞춘 일자별 여행 코스를 추천해 주는 서비스",
    );
  });
});
