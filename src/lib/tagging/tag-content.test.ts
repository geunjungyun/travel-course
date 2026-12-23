// @vitest-environment node
import Anthropic from "@anthropic-ai/sdk";
import { describe, expect, it } from "vitest";
import { SAMPLE_CONTENTS } from "@/lib/tagging/sample-contents";
import { tagContent, type TaggableContent } from "@/lib/tagging/tag-content";

const palace: TaggableContent = {
  name: "경복궁",
  category: "고궁",
  description: "조선 왕조의 법궁. 봄과 가을에 야간 특별 관람이 열린다.",
};

const palaceTags = {
  interests: ["history", "night_view"],
  seasons: ["spring", "autumn"],
  timesOfDay: ["evening"],
  setting: "outdoor",
};

/** 실제 SDK를 쓰되, 네트워크 대신 정해 둔 응답을 돌려주는 클라이언트 */
function fakeClient(body: object, status = 200) {
  const requests: Record<string, unknown>[] = [];
  const client = new Anthropic({
    apiKey: "test-key",
    maxRetries: 0,
    fetch: async (_url, init) => {
      requests.push(JSON.parse(String(init?.body)));
      return Response.json(body, { status });
    },
  });
  return { client, requests };
}

function message(text: string | null, stopReason = "end_turn") {
  return {
    id: "msg_test",
    type: "message",
    role: "assistant",
    model: "claude-opus-5-6",
    content: text === null ? [] : [{ type: "text", text }],
    stop_reason: stopReason,
    stop_sequence: null,
    usage: { input_tokens: 1, output_tokens: 1 },
  };
}

describe("tagContent", () => {
  it("LLM 응답을 메타태그로 돌려준다", async () => {
    const { client } = fakeClient(message(JSON.stringify(palaceTags)));

    await expect(tagContent(client, palace)).resolves.toEqual(palaceTags);
  });

  it("해당하는 태그가 없는 콘텐츠도 처리한다", async () => {
    const none = { interests: [], seasons: [], timesOfDay: [], setting: "unknown" };
    const { client } = fakeClient(message(JSON.stringify(none)));

    await expect(tagContent(client, palace)).resolves.toEqual(none);
  });

  it("중복된 태그를 없애고 정해진 순서로 맞춘다", async () => {
    const { client } = fakeClient(
      message(
        JSON.stringify({
          interests: ["night_view", "history", "night_view"],
          seasons: ["autumn", "spring", "autumn"],
          timesOfDay: ["evening", "evening"],
          setting: "outdoor",
        }),
      ),
    );

    await expect(tagContent(client, palace)).resolves.toEqual(palaceTags);
  });

  it.each(SAMPLE_CONTENTS)(
    "비짓서울 샘플 $content.name을 앞뒤 공백 없이 JSON으로 보낸다",
    async ({ content }) => {
      const { client, requests } = fakeClient(message(JSON.stringify(palaceTags)));

      await tagContent(client, {
        ...content,
        name: `  ${content.name}\n`,
        description: ` ${content.description} `,
      });

      expect(requests).toHaveLength(1);
      const messages = requests[0].messages as { content: string }[];
      expect(messages).toHaveLength(1);
      expect(JSON.parse(messages[0].content)).toEqual(content);
    },
  );

  it("모든 태그 항목을 담은 형식을 강제한다", async () => {
    const { client, requests } = fakeClient(message(JSON.stringify(palaceTags)));

    await tagContent(client, palace);

    expect(requests[0].output_config).toMatchObject({
      format: {
        type: "json_schema",
        schema: {
          required: ["interests", "seasons", "timesOfDay", "setting"],
          additionalProperties: false,
        },
      },
    });
  });

  it.each([
    ["이름", { ...palace, name: "  " }],
    ["설명", { ...palace, description: "" }],
  ])("%s이 비어 있으면 LLM을 호출하지 않고 실패한다", async (_field, content) => {
    const { client, requests } = fakeClient(message(JSON.stringify(palaceTags)));

    await expect(tagContent(client, content)).rejects.toMatchObject({
      name: "TaggingError",
      reason: "empty_content",
    });
    expect(requests).toHaveLength(0);
  });

  it.each([
    ["모델이 거절하면", message(null, "refusal"), "refused"],
    ["응답이 잘리면", message('{"interests":["his', "max_tokens"), "incomplete"],
    [
      "형식 강제에 실패하면",
      message(JSON.stringify(palaceTags), "schema_enforcement_failed"),
      "invalid_output",
    ],
    ["JSON이 아니면", message("태그: 역사"), "invalid_output"],
    ["응답이 비어 있으면", message(null), "invalid_output"],
    [
      "정해진 목록에 없는 태그가 오면",
      message(JSON.stringify({ ...palaceTags, interests: ["romance"] })),
      "invalid_output",
    ],
    [
      "태그 항목이 빠지면",
      message(JSON.stringify({ ...palaceTags, setting: undefined })),
      "invalid_output",
    ],
  ])("%s 이유를 담아 실패한다", async (_case, response, reason) => {
    const { client } = fakeClient(response);

    await expect(tagContent(client, palace)).rejects.toMatchObject({
      name: "TaggingError",
      reason,
    });
  });

  it("API 오류는 종류를 알 수 있게 그대로 전달한다", async () => {
    const { client } = fakeClient(
      { type: "error", error: { type: "rate_limit_error", message: "limit" } },
      429,
    );

    await expect(tagContent(client, palace)).rejects.toBeInstanceOf(
      Anthropic.RateLimitError,
    );
  });
});
