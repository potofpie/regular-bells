import type { AgentContext, AgentRequest, AgentResponse } from "@agentuity/sdk";
import { groq } from "@ai-sdk/groq";
import { openai } from "@ai-sdk/openai";
import { render } from "@react-email/components";
import { generateObject } from "ai";
import type { z } from "zod";
import {
	breakdownSystemPrompt,
	dateSystemPrompt,
	taxSystemPrompt,
	totalLineItemsSystemPrompt,
	totalSystemPrompt,
	transactionNumberSystemPrompt,
	vendorSystemPrompt,
} from "../../prompts";
import { ReceiptSummary } from "../../templates/receipt-summary";
import {
	dateSchema,
	shawsSchema,
	taxSchema,
	totalLineItemsSchema,
	totalSchema,
	transactionNumberSchema,
	vendorSchema,
} from "../../types/index";

export async function saveReceipt(
	req: AgentRequest,
	resp: AgentResponse,
	vendor: string,
	transactionNumber: string,
	date: string,
	receipt: z.infer<typeof shawsSchema>,
	rawText: string,
	ctx: AgentContext,
) {
	const receiptId = `${vendor}-${transactionNumber}-${date.split("/").reverse().join("_")}`;
	// await ctx.objectstore.put("receipt", receiptId, rawText);
	await ctx.kv.set("receipt", receiptId, receiptId);
}

// Function to divide tax by categories while handling cents properly
function divideTaxByCategories(
	tax: number,
	categories: string[],
): Record<string, number> {
	if (categories.length === 0) return {};
	if (categories.length === 1) return { [categories[0] as string]: tax };

	// Convert to cents to avoid floating point issues
	const taxInCents = Math.round(tax * 100);
	const baseAmount = Math.floor(taxInCents / categories.length);
	const remainder = taxInCents % categories.length;

	const result: Record<string, number> = {};

	// Distribute base amount to all categories
	categories.forEach((category) => {
		result[category] = baseAmount / 100;
	});

	// Distribute remaining cents round-robin style
	for (let i = 0; i < remainder; i++) {
		const category = categories[i % categories.length];
		result[category as string] = (result[category as string] || 0) + 0.01;
	}

	return result;
}

export default async function Agent(
	req: AgentRequest,
	resp: AgentResponse,
	ctx: AgentContext,
) {
	const rawText = await req.data.text();

	if (!rawText) {
		return resp.text("No email provided");
	}

	try {
		const result = await generateObject({
			model: openai("o3-mini"),
			system: vendorSystemPrompt,
			prompt: rawText,
			schema: vendorSchema,
			maxRetries: 3,
		});

		const breakdownPromise = generateObject({
			model: openai("o4-mini"),
			system: breakdownSystemPrompt,
			prompt: rawText,
			schema: shawsSchema,
			maxRetries: 3,
		});

		const transactionNumberPromise = generateObject({
			model: openai("o3-mini"),
			system: transactionNumberSystemPrompt,
			prompt: rawText,
			schema: transactionNumberSchema,
			maxRetries: 3,
		});
		const totalLineItemsPromise = generateObject({
			model: openai("o3-mini"),
			system: totalLineItemsSystemPrompt,
			prompt: rawText,
			schema: totalLineItemsSchema,
			maxRetries: 3,
		});
		const totalPromise = generateObject({
			model: openai("o3-mini"),
			system: totalSystemPrompt,
			prompt: rawText,
			schema: totalSchema,
			maxRetries: 3,
		});
		const datePromise = generateObject({
			model: openai("o3-mini"),
			system: dateSystemPrompt,
			prompt: rawText,
			schema: dateSchema,
			maxRetries: 3,
		});
		const taxPromise = generateObject({
			model: openai("o3-mini"),
			system: taxSystemPrompt,
			prompt: rawText,
			schema: taxSchema,
			maxRetries: 3,
		});

		const [
			{
				object: { items },
			},
			{
				object: { transactionNumber },
			},
			{
				object: { total },
			},
			{
				object: { total: totalLineItems },
			},
			{
				object: { date },
			},
			{
				object: { tax },
			},
		] = await Promise.all([
			breakdownPromise,
			transactionNumberPromise,
			totalPromise,
			totalLineItemsPromise,
			datePromise,
			taxPromise,
		]);

		// loop over this and total the items by category
		const totalByCategory = items.reduce(
			(acc: Record<string, number>, item: any) => {
				acc[item.category.category] =
					(acc[item.category.category] || 0) + item.price;
				return acc;
			},
			{} as Record<string, number>,
		);

		const categories = Object.keys(totalByCategory);

		const dividedTax = divideTaxByCategories(tax, categories);

		// await saveReceipt(
		// 	req,
		// 	resp,
		// 	result.object.sender,
		// 	transactionNumber,
		// 	date,
		// 	{ items },
		// 	rawText,
		// 	ctx,
		// );
		// Generate email template

		const payload = {
			receipt: { items },
			categoryTotals: totalByCategory,
			dividedTax: dividedTax,
			transactionNumber: transactionNumber,
			vendor: result.object.sender,
			totalLineItems: totalLineItems,
			date: date,
			total: total,
			tax: tax,
		};
		// write this to a file
		ctx.logger.info(JSON.stringify(payload, null, 2));

		const html = await render(ReceiptSummary(payload));
		return resp.text(html);
	} catch (error) {
		ctx.logger.error("Error running agent:", error);
		return resp.text("Sorry, there was an error processing your request.");
	}
}
