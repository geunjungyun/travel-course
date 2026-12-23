// @vitest-environment node
// 실제 LLM을 호출하는 테스트입니다. API 키가 필요하고 비용이 들어 npm test에서는 빠집니다.
import Anthropic from "@anthropic-ai/sdk";
import { expect, it } from "vitest";
import { SAMPLE_CONTENTS } from "@/lib/tagging/sample-contents";
import { tagContent } from "@/lib/tagging/tag-content";

it.each(SAMPLE_CONTENTS)("$content.name", async ({ content, expected }) => {
  const tags = await tagContent(new Anthropic(), content);
  console.log(content.name, tags);

  expect(tags.interests).toContain(expected.interest);
  if (expected.setting) {
    expect(tags.setting).toBe(expected.setting);
  }
});
