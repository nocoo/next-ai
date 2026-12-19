// Test setup - mock server-only and AI SDK modules before any tests run.
import { mock } from "bun:test";

// `server-only` throws in non-Next.js environments; stub it out for tests.
mock.module("server-only", () => ({}));

// Mock AI SDK provider factories. Unit tests verify wiring without making
// real network calls — actual API calls are exercised in integration tests.
mock.module("@ai-sdk/anthropic", () => ({
  createAnthropic: mock((opts: { baseURL: string; apiKey: string }) => {
    const clientFn = mock((model: string) => ({
      type: "anthropic",
      model,
      ...opts,
    }));
    return clientFn;
  }),
}));

mock.module("@ai-sdk/openai", () => ({
  createOpenAI: mock((opts: { baseURL: string; apiKey: string }) => {
    const clientFn = mock((model: string) => ({
      type: "openai",
      model,
      ...opts,
    }));
    return clientFn;
  }),
}));

mock.module("ai", () => ({
  generateText: mock(async () => ({
    text: "mocked response",
    usage: { inputTokens: 10, outputTokens: 20, totalTokens: 30 },
  })),
  streamText: mock(() => ({
    textStream: new ReadableStream({
      start(controller) {
        controller.enqueue("streamed ");
        controller.enqueue("response");
        controller.close();
      },
    }),
  })),
}));
