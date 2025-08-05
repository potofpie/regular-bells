<div align="center">
    <img src="https://raw.githubusercontent.com/agentuity/cli/refs/heads/main/.github/Agentuity.png" alt="Agentuity" width="100"/> <br/>
    <strong>Build Agents, Not Infrastructure</strong> <br/>
    <br/>
        <a target="_blank" href="https://app.agentuity.com/deploy" alt="Agentuity">
            <img src="https://app.agentuity.com/img/deploy.svg" /> 
        </a>
    <br />
</div>

# 🤖 Regular Bells - Email Receipt Processing Agent

Welcome to Regular Bells, an Agentuity AI Agent project that automatically extracts and classifies transactions from incoming emails, returning structured receipt summaries. This project demonstrates AI agent capabilities for email processing and transaction analysis.

## 🎯 What This Project Does

Regular Bells is an AI agent project that processes email receipts and provides intelligent transaction analysis:

- **📧 Email Processing**: Automatically parses incoming email receipts from multiple vendors
- **🤖 AI Classification**: Uses OpenAI models to categorize purchases into 4 smart categories:
  - 🐕 **Pet**: Pet supplies, food, toys, and pet-related items
  - 🛒 **Groceries**: Food, snacks, and grocery store items  
  - 🏠 **Household Essentials**: Cleaning supplies, paper products, personal care
  - 🛍️ **Shopping**: Clothing, shoes, and general retail items
- **💰 Smart Tax Distribution**: Proportionally distributes tax across purchase categories
- **📄 HTML Summaries**: Generates HTML receipt summaries using React Email
- **🔍 Metadata Extraction**: Extracts transaction numbers, dates, totals, and vendor information

### Supported Vendors
Currently supports Amazon, Shaw's supermarket, and gracefully handles unknown vendors.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Bun**: Version 1.2.4 or higher
- **Agentuity**: An Agentuity account and the Agentuity CLI installed

## 🚀 Getting Started

### Authentication

Before using Agentuity, you need to authenticate:

Click the deploy now button above and follow the deployment wizard to create your own instance of Regular Bells! This will set up the email receipt processing agents in your Agentuity account.

After deployment, clone the newly created repository to your local machine to start customizing and extending the email processing capabilities.



```bash
agentuity login
```


### Development Mode
Run your project in development mode with:
```bash
agentuity dev
```

This will start your project and open a new browser window connecting your agent to the Agentuity Console in DevMode, allowing you to test and debug your agent in real-time.

You can now test Regular Bells in two ways:
- **Dev Mode Testing**: Paste email receipt content directly into the Agentuity Console dev interface to see how the AI categorizes items and extracts transaction data
- **Live Email Testing**: Once deployed, find your email-agent's unique email address in the Agentuity Console and forward actual email receipts to test the complete processing pipeline

## 🌐 Deployment

When you're ready to deploy your agent to the Agentuity Cloud:

```bash
agentuity deploy
```

This command will bundle your agent and deploy it to the cloud, making it accessible via the Agentuity platform.

## 📚 Project Structure

```
regular-bells/
├── src/
│   ├── agents/
│   │   ├── email-agent/         # Entry point agent - handles incoming emails
│   │   └── ingress-agent/       # Main processing agent - AI analysis & categorization
│   ├── prompts/                 # AI model instructions for different extraction tasks
│   ├── templates/               # React Email templates for receipt formatting
│   │   └── receipt-summary.tsx  # HTML receipt template
│   └── types/                   # Zod validation schemas for data structures
├── agentuity.yaml              # Agentuity deployment configuration
├── package.json                # Dependencies including AI SDK, React Email
├── tsconfig.json              # TypeScript configuration
└── biome.json                 # Code formatting and linting rules
```

### Key Components

- **Two-Agent Architecture**: 
  - `email-agent`: Receives emails and forwards to processing
  - `ingress-agent`: Performs parallel AI extraction using OpenAI o3-mini and o4-mini models
- **Type-Safe Processing**: Uses Zod schemas for validation and TypeScript for type safety
- **React Email Templates**: Receipt formatting with category breakdowns
- **Smart Prompts**: Specialized AI instructions for vendor detection, item categorization, and metadata extraction

## 🔧 Configuration

Your project configuration is stored in `agentuity.yaml`. This file defines your agents, development settings, and deployment configuration.

### Environment Variables

This project requires the following environment variables:


```bash
# Required for AI processing
OPENAI_API_KEY=your_openai_api_key_here

# Automatically set by Agentuity
AGENTUITY_API_KEY=auto_set_by_platform
AGENTUITY_TRANSPORT_URL=auto_set_by_platform
```

### Agent Configuration

The project includes two configured agents:
- **ingress-agent**: Main processing engine with OpenAI integration
- **email-agent**: Email handling and orchestration

## 🔄 How It Works

1. **Email Reception**: Email agent receives incoming email receipts
2. **Content Extraction**: Raw email text is extracted and forwarded to ingress agent  
3. **Parallel AI Processing**: Ingress agent runs multiple AI models simultaneously to extract:
   - Vendor identification (Amazon, Shaw's, unknown)
   - Transaction metadata (number, date, total, tax)
   - Individual item categorization with reasoning
4. **Smart Tax Distribution**: Tax is proportionally distributed across purchase categories
5. **HTML Output**: React Email template generates HTML receipt summary
6. **Structured Response**: Returns formatted receipt with category breakdowns and totals

## 🛠️ Advanced Usage

### Example Output

When you send an email receipt to Regular Bells, you'll receive an HTML summary like this:

```json
{
  "vendor": "shaws",
  "transactionNumber": "123456789", 
  "date": "01-15-2025",
  "total": 45.67,
  "tax": 3.42,
  "categoryTotals": {
    "groceries": 35.25,
    "household_essentials": 7.00
  },
  "dividedTax": {
    "groceries": 2.84,
    "household_essentials": 0.58
  },
  "items": [
    {
      "name": "Organic Bananas",
      "price": 3.99,
      "category": "groceries",
      "reasoning": "Fresh fruit sold in grocery stores"
    }
  ]
}
```

### Adding Environment Variables

You can set additional environment variables for your project:

```bash
agentuity env set KEY VALUE
```

### Secrets Management

For sensitive information, use secrets:

```bash
agentuity env set --secret KEY VALUE
```

## 🔧 Extending Regular Bells

This project is designed to be easily extensible:

### Adding New Vendors
1. Update the `vendorSchema` in `src/types/index.ts`
2. Modify the `vendorSystemPrompt` in `src/prompts/index.ts`
3. Test with sample receipts from the new vendor

### Adding Categories  
1. Extend the `categorySchema` with new category literals
2. Update emoji mappings in `src/templates/receipt-summary.tsx`
3. Adjust AI prompts to recognize the new category

### Custom Output Formats
- Modify React Email templates in `src/templates/`
- Add new response formatters in the agents
- Create additional Zod schemas for validation

### Tech Stack Used
- **TypeScript** for type safety
- **Zod** for runtime validation  
- **OpenAI AI SDK** for model integration
- **React Email** for email templates
- **Biome** for code formatting and linting

## 📖 Documentation

For comprehensive documentation on the Agentuity JavaScript SDK, visit:
[https://agentuity.dev/SDKs/javascript](https://agentuity.dev/SDKs/javascript)

## 🆘 Troubleshooting

If you encounter any issues:

1. Check the [documentation](https://agentuity.dev/SDKs/javascript)
2. Join our [Discord community](https://discord.gg/agentuity) for support
3. Contact the Agentuity support team

## 📝 License

This project is licensed under the terms specified in the LICENSE file.
