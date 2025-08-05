import type { z } from 'zod';
import { ReceiptSummary } from '../src/templates/receipt-summary';
import sampleData from '../src/templates/sample-data.json';
import type { shawsSchema } from '../src/types';


// this is a preview for the email agent
export default function ReceiptSummaryPreview() {
    return (
        <ReceiptSummary
            receipt={sampleData.receipt as z.infer<typeof shawsSchema>}
            categoryTotals={sampleData.categoryTotals}
            dividedTax={sampleData.dividedTax}
            transactionNumber={sampleData.transactionNumber}
            vendor={sampleData.vendor}
            date={sampleData.date}
            total={sampleData.total}
            totalLineItems={sampleData.totalLineItems}
            tax={sampleData.tax}
        />
    );
}
