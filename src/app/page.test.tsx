import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import Home from "@/app/page";

describe("첫 화면", () => {
  beforeEach(() => {
    render(<Home />);
  });
  afterEach(cleanup);

  it("서비스 제목을 h1 하나로 보여준다", () => {
    const headings = screen.getAllByRole("heading", { level: 1 });

    expect(headings.map((heading) => heading.textContent)).toEqual([
      "내 취향에 꼭 맞는 여행 코스를 만들어 보세요",
    ]);
  });

  it("이용 단계를 1단계부터 순서대로 보여준다", () => {
    const steps = screen.getAllByRole("listitem").map((item) => ({
      number: within(item).getByText(/^\d+단계$/).textContent,
      title: within(item).getByRole("heading", { level: 2 }).textContent,
    }));

    expect(steps).toEqual([
      { number: "1단계", title: "취향 입력" },
      { number: "2단계", title: "코스 생성" },
      { number: "3단계", title: "코스 확인" },
    ]);
  });

  it("아직 준비 중인 코스 만들기 버튼은 누를 수 없다", () => {
    const button = screen.getByRole<HTMLButtonElement>("button", {
      name: /여행 코스 만들기/,
    });

    expect(button.disabled).toBe(true);
  });
});
