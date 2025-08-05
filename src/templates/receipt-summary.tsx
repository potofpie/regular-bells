import {
    Body,
    Container,
    Head,
    Hr,
    Html,
    Section,
    Text,
} from "@react-email/components";

import type { z } from "zod";
import type { shawsSchema } from "../types/index.js";

interface ReceiptSummaryProps {
    receipt: z.infer<typeof shawsSchema>;
    categoryTotals: Record<string, number>;
    dividedTax: Record<string, number>;
    transactionNumber: string;
    vendor: string;
    date: string;
    total: number;
    totalLineItems: number;
    tax: number;
}

export function ReceiptSummary({
    receipt,
    categoryTotals,
    dividedTax,
    transactionNumber,
    vendor,
    date,
    total,
    totalLineItems,
    tax,
}: ReceiptSummaryProps) {
    return (
        <Html>
            <Head />
            <Body
                style={{
                    fontFamily: "Courier New, monospace",
                    margin: 0,
                    padding: 0,
                    backgroundColor: "#f5f5f5",
                    color: "#000",
                }}
            >
                <Container
                    style={{
                        maxWidth: "400px",
                        margin: "0 auto",
                        padding: "15px",
                        backgroundColor: "#fff",
                        border: "1px solid #ccc",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    }}
                >
                    <Section>
                        <Text
                            style={{
                                fontSize: "16px",
                                fontWeight: "bold",
                                color: "#000",
                                textAlign: "center",
                                borderBottom: "1px solid #000",
                                paddingBottom: "8px",
                                marginBottom: "15px",
                            }}
                        >
                            RECEIPT PROCESSED
                        </Text>

                        <Text
                            style={{
                                fontSize: "12px",
                                color: "#333",
                                textAlign: "center",
                                marginBottom: "20px",
                            }}
                        >
                            {vendor.toUpperCase()} RECEIPT CATEGORIZED
                        </Text>

                        <Hr
                            style={{
                                margin: "15px 0",
                                border: "none",
                                borderTop: "1px dashed #000",
                            }}
                        />

                        <Text
                            style={{
                                fontSize: "14px",
                                fontWeight: "bold",
                                color: "#000",
                                textAlign: "center",
                                marginBottom: "10px",
                            }}
                        >
                            CATEGORY BREAKDOWN
                        </Text>

                        {Object.entries(categoryTotals).map(([category, amount]) => {
                            const getEmoji = (cat: string) => {
                                switch (cat) {
                                    case "pet":
                                        return "🐕";
                                    case "groceries":
                                        return "🛒";
                                    case "household_essentials":
                                        return "🏠";
                                    case "shopping":
                                        return "🛍️";
                                    default:
                                        return "📦";
                                }
                            };

                            return (
                                <Section key={category} style={{ margin: "5px 0" }}>
                                    <Text
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            margin: "2px 0",
                                            fontSize: "12px",
                                            fontFamily: "Courier New, monospace",
                                        }}
                                    >
                                        <span style={{ textTransform: "uppercase" }}>
                                            {getEmoji(category)} {category.replace("_", " ")}:
                                        </span>
                                        <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                                            <span style={{ fontWeight: "bold" }}>
                                                ${(amount + (dividedTax[category] || 0)).toFixed(2)}
                                            </span>
                                            <span style={{ fontSize: "8px", color: "#333" }}>
                                                ${amount.toFixed(2)} + ${(dividedTax[category] || 0).toFixed(2)} tax
                                            </span>
                                        </span>
                                    </Text>
                                </Section>
                            );
                        })}

                        <Hr
                            style={{
                                margin: "15px 0",
                                border: "none",
                                borderTop: "1px dashed #000",
                            }}
                        />

                        <Section
                            style={{
                                backgroundColor: "#f8f8f8",
                                padding: "10px",
                                border: "1px solid #ccc",
                                marginBottom: "15px",
                            }}
                        >
                            <Text
                                style={{
                                    margin: "3px 0",
                                    fontSize: "11px",
                                    fontFamily: "Courier New, monospace",
                                }}
                            >
                                <strong>DATE:</strong> {date}
                            </Text>
                            <Text
                                style={{
                                    margin: "3px 0",
                                    fontSize: "11px",
                                    fontFamily: "Courier New, monospace",
                                }}
                            >
                                <strong>TRANSACTION:</strong> {transactionNumber}
                            </Text>
                            <Text
                                style={{
                                    margin: "3px 0",
                                    fontSize: "11px",
                                    fontFamily: "Courier New, monospace",
                                }}
                            >
                                <strong>TAX:</strong> ${tax.toFixed(2)}
                            </Text>
                            <Text
                                style={{
                                    margin: "3px 0",
                                    fontSize: "11px",
                                    fontFamily: "Courier New, monospace",
                                }}
                            >
                                <strong>TOTAL:</strong> ${total.toFixed(2)}
                            </Text>
                            <Text
                                style={{
                                    margin: "3px 0",
                                    fontSize: "11px",
                                    fontFamily: "Courier New, monospace",
                                }}
                            >
                                <strong>LINE ITEMS:</strong> {totalLineItems}
                            </Text>
                        </Section>

                        <Hr
                            style={{
                                margin: "15px 0",
                                border: "none",
                                borderTop: "1px dashed #000",
                            }}
                        />

                        <Text
                            style={{
                                fontSize: "12px",
                                fontWeight: "bold",
                                color: "#000",
                                marginBottom: "8px",
                                textAlign: "center",
                            }}
                        >
                            ITEM DETAILS
                        </Text>

                        {receipt.items.map((item, index) => {
                            const getEmoji = (cat: string) => {
                                switch (cat) {
                                    case "pet":
                                        return "🐕";
                                    case "groceries":
                                        return "🛒";
                                    case "household_essentials":
                                        return "🏠";
                                    default:
                                        return "📦";
                                }
                            };

                            return (
                                <Section key={index} style={{ margin: "5px 0" }}>
                                    <Text
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            margin: "1px 0",
                                            fontSize: "10px",
                                            color: "#333",
                                            fontFamily: "Courier New, monospace",
                                        }}
                                    >
                                        <span style={{ flex: "1" }}>
                                            {getEmoji(item.category.category)} {item.name}
                                        </span>
                                        <span style={{ marginLeft: "10px" }}>
                                            ${item.price.toFixed(2)}
                                        </span>
                                    </Text>
                                    <Text
                                        style={{
                                            margin: "1px 0",
                                            fontSize: "9px",
                                            color: "#666",
                                            fontStyle: "italic",
                                            fontFamily: "Courier New, monospace",
                                        }}
                                    >
                                        ({item.category.category.replace("_", " ")})
                                    </Text>
                                    <Text
                                        style={{
                                            margin: "1px 0",
                                            fontSize: "8px",
                                            color: "#999",
                                            fontFamily: "Courier New, monospace",
                                        }}
                                    >
                                        {item.reasoning}
                                    </Text>
                                </Section>
                            );
                        })}

                        <Hr
                            style={{
                                margin: "15px 0",
                                border: "none",
                                borderTop: "1px dashed #000",
                            }}
                        />

                        <Text
                            style={{
                                fontSize: "10px",
                                color: "#666",
                                textAlign: "center",
                                fontFamily: "Courier New, monospace",
                                marginTop: "10px",
                            }}
                        >
                            THANK YOU FOR YOUR BUSINESS
                        </Text>
                    </Section>
                </Container>
            </Body>
        </Html>
    );
}

export function generateReceiptSummaryText(
    receipt: z.infer<typeof shawsSchema>,
    categoryTotals: Record<string, number>,
    transactionNumber: string,
    vendor: string,
    date: string,
    total: number,
): string {
    return `
Receipt Processed - ${vendor}

Date: ${date}
Transaction: ${transactionNumber}
Total: $${total.toFixed(2)}
Line Items: ${receipt.items.length}

Category Breakdown:
${Object.entries(categoryTotals)
            .map(
                ([category, amount]) =>
                    `${category.replace("_", " ")}: $${amount.toFixed(2)}`,
            )
            .join("\n")}
  `.trim();
}
