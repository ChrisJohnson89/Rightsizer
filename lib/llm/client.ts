// Placeholder for LLM client wiring. This will eventually configure
// an OpenAI client or similar with request-scoped credentials.
export function createLLMClient() {
  // TODO: Initialize LLM client once provider and credentials are defined.
  return {
    // Future call signature for running prompts against the model.
    async generate(_input: unknown) {
      // TODO: Wire to LLM provider.
      throw new Error("LLM client not implemented.");
    }
  };
}
