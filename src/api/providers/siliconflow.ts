import { siliconflowModels, siliconflowDefaultModelId } from "@roo-code/types"

import type { ApiHandlerOptions } from "../../shared/api"

import { getModelParams } from "../transform/model-params"

import { OpenAiHandler } from "./openai"

export class SiliconflowHandler extends OpenAiHandler {
	constructor(options: ApiHandlerOptions) {
		super({
			...options,
			openAiApiKey: options.siliconflowApiKey ?? "not-provided",
			openAiModelId: options.apiModelId ?? siliconflowDefaultModelId,
			openAiBaseUrl: options.siliconflowBaseUrl ?? "https://api.siliconflow.cn",
			openAiStreamingEnabled: true,
			includeMaxTokens: true,
		})
	}

	override getModel() {
		const id = this.options.apiModelId ?? siliconflowDefaultModelId
		const info =
			siliconflowModels[id as keyof typeof siliconflowModels] || siliconflowModels[siliconflowDefaultModelId]
		const params = getModelParams({
			format: "openai",
			modelId: id,
			model: info,
			settings: this.options,
		})
		return { id, info, ...params }
	}
}
