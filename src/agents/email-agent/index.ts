import type { AgentContext, AgentRequest, AgentResponse } from "@agentuity/sdk";

export default async function Agent(
	req: AgentRequest,
	resp: AgentResponse,
	ctx: AgentContext,
) {
	const email = await req.data.email();
	const rawText = email.text() ?? "";

	if (!rawText) {
		return resp.text("No email provided");
	}
	const agent = await ctx.getAgent({
		name: "ingress-agent",
	});
	const result = await agent.run({
		data: rawText,
	});

	const txt = await result.data.text();

	return resp.html(txt);
}
