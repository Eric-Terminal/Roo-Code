import type { ModelInfo } from "../model.js"

// https://jycsztniptyz.ap-northeast-1.clawcloudrun.com/
export type EtosModelId = keyof typeof etosModels | (string & {})

export const etosDefaultModelId: EtosModelId = "gemini-2.5-pro"

export const etosModels = {
	"gemini-2.5-pro": {
		maxTokens: 32_768, // A reasonable default
		contextWindow: 1_000_000,
		supportsImages: true,
		supportsPromptCache: true,
		inputPrice: 0,
		outputPrice: 0,
		cacheWritesPrice: 0,
		cacheReadsPrice: 0,
		description: `Gemini 2.5 Pro model from ETOS.`,
	},
	"gemini-2.5-flash": {
		maxTokens: 32_768,
		contextWindow: 1_000_000,
		supportsImages: true,
		supportsPromptCache: true,
		inputPrice: 0,
		outputPrice: 0,
		cacheWritesPrice: 0,
		cacheReadsPrice: 0,
		description: `Gemini 2.5 Flash model from ETOS.`,
	},
	"gemini-2.0-flash": {
		maxTokens: 16_384,
		contextWindow: 128_000,
		supportsImages: true,
		supportsPromptCache: true,
		inputPrice: 0,
		outputPrice: 0,
		cacheWritesPrice: 0,
		cacheReadsPrice: 0,
		description: `Gemini 2.0 Flash model from ETOS.`,
	},
} as const satisfies Record<string, ModelInfo>

export const ETOS_DEFAULT_TEMPERATURE = 0.6
