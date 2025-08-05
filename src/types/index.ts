import { z } from "zod";

export const vendorSchema = z.object({
	sender: z.union([
		z.literal("amazon"),
		z.literal("shaws"),
		z.literal("unknown"),
	]),
});

export const categorySchema = z.object({
	category: z.union([
		z.literal("pet", {
			description: "Pet supplies like food, toys, and other pet-related items.",
		}),
		z.literal("groceries", {
			description:
				"Groceries like food, snacks, and other items you would find in a grocery store.",
		}),
		z.literal("shopping", {
			description:
				"Shopping items like clothes, shoes, and other items you would find in a shopping store. Anything that is not groceries, pet, or household essentials.",
		}),
		z.literal("household_essentials", {
			description:
				"Home essentials like cleaning supplies, paper products, and personal care items (e.g., toilet paper, dish soap, laundry detergent, etc.).  Dont include items that are not household essentials. Candles, lamps, other decor, etc.",
		}),
	]),
});

export const shawsSchema = z.object({
	items: z.array(
		z.object({
			name: z.string().describe("The name of the item"),
			price: z.number().describe("The price of the item"),
			category: categorySchema,
			reasoning: z.string().describe("Why this item is in this category"),
		}),
	),
});

export const transactionNumberSchema = z.object({
	transactionNumber: z
		.string()
		.describe("The transaction number of the receipt"),
});
export const totalLineItemsSchema = z.object({
	total: z
		.number()
		.describe(
			"The total number of line items on the receipt. If there is a quantity, multiply the quantity only count the line item once.",
		),
});

export const dateSchema = z.object({
	date: z.string().describe("The date of the receipt in MM-DD-YYYY format"),
});

export const totalSchema = z.object({
	total: z.number().describe("The total of the receipt"),
});

export const taxSchema = z.object({
	tax: z
		.number()
		.describe(
			"The tax or fees of the receipt. basically anything that is not the sub total",
		),
});
