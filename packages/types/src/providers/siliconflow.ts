import type { ModelInfo } from "../model.js"

// https://api.siliconflow.cn
export type SiliconflowModelId = keyof typeof siliconflowModels | (string & {})

export const siliconflowDefaultModelId: SiliconflowModelId = "deepseek-ai/DeepSeek-R1"

export const siliconflowModels = {
	"deepseek-ai/DeepSeek-R1": {
		maxTokens: 16_384, // Making a reasonable assumption, as it's not specified
		contextWindow: 160_000,
		supportsImages: false,
		supportsPromptCache: true,
		inputPrice: 0,
		outputPrice: 0,
		cacheWritesPrice: 0,
		cacheReadsPrice: 0,
		description: `DeepSeek-R1 model from SiliconFlow.`,
	},
	"Qwen/Qwen3-Coder-480B-A35B-Instruct": {
		maxTokens: 16_384,
		contextWindow: 256_000,
		supportsImages: false,
		supportsPromptCache: true,
		inputPrice: 0,
		outputPrice: 0,
		cacheWritesPrice: 0,
		cacheReadsPrice: 0,
		description: `Qwen3-Coder-480B-A35B-Instruct model from SiliconFlow.`,
	},
	"Qwen/Qwen3-Coder-30B-A3B-Instruct": {
		maxTokens: 16_384,
		contextWindow: 256_000,
		supportsImages: false,
		supportsPromptCache: true,
		inputPrice: 0,
		outputPrice: 0,
		cacheWritesPrice: 0,
		cacheReadsPrice: 0,
		description: `Qwen3-Coder-30B-A3B-Instruct model from SiliconFlow.`,
	},
	"moonshotai/Kimi-K2-Instruct": {
		maxTokens: 16_384,
		contextWindow: 128_000,
		supportsImages: false,
		supportsPromptCache: true,
		inputPrice: 0,
		outputPrice: 0,
		cacheWritesPrice: 0,
		cacheReadsPrice: 0,
		description: `Kimi-K2-Instruct model from SiliconFlow.`,
	},
	"Qwen/Qwen3-235B-A22B-Instruct-2507": {
		maxTokens: 16_384,
		contextWindow: 256_000,
		supportsImages: false,
		supportsPromptCache: true,
		inputPrice: 0,
		outputPrice: 0,
		cacheWritesPrice: 0,
		cacheReadsPrice: 0,
		description: `Qwen3-235B-A22B-Instruct-2507 model from SiliconFlow.`,
	},
} as const satisfies Record<string, ModelInfo>

export const SILICONFLOW_DEFAULT_TEMPERATURE = 0.6
