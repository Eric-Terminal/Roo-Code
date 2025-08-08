import { etosModels, etosDefaultModelId } from "@roo-code/types"

import type { ApiHandlerOptions } from "../../shared/api"

import { getModelParams } from "../transform/model-params"

import { OpenAiHandler } from "./openai"

export class EtosHandler extends OpenAiHandler {
	constructor(options: ApiHandlerOptions) {
		const openAiBaseUrl = options.etosBaseUrl ?? "https://jvysyeqpwnnd.ap-northeast-1.clawcloudrun.com"

		const urlHost = new URL(openAiBaseUrl).host
		const isEtos = urlHost.endsWith(".clawcloudrun.com")

		super({
			...options,
			openAiApiKey: options.etosApiKey ?? "not-provided",
			openAiModelId: options.apiModelId ?? etosDefaultModelId,
			openAiBaseUrl,
			openAiStreamingEnabled: true,
			includeMaxTokens: true,
			...(isEtos && {
				openAiHeaders: {
					"Content-Type": "application/json",
					...(options.etosApiKey && { "api-key": options.etosApiKey }),
				},
			}),
		})
	}

	override getModel() {
		const id = this.options.apiModelId ?? etosDefaultModelId
		const info = etosModels[id as keyof typeof etosModels] || etosModels[etosDefaultModelId]
		const params = getModelParams({
			format: "openai",
			modelId: id,
			model: info,
			settings: this.options,
		})
		return { id, info, ...params }
	}
}
