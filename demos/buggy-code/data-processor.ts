/**
 * Demo: Data Processor with silent failures
 * ─────────────────────────────────────────────
 * This file demonstrates issues the pr-review-toolkit would catch,
 * especially the silent-failure-hunter agent:
 *
 *   - Silent catch blocks that swallow errors
 *   - Fallback logic that hides problems
 *   - Missing test coverage for edge cases
 *   - Type design issues (loose types, weak invariants)
 *
 * Try: /review-pr on a PR containing this file
 */

type DataRecord = {
  id: string;
  // TYPE ISSUE: 'any' payload defeats type safety
  payload: any;
  timestamp: number;
  status: string; // TYPE ISSUE: should be a union type
};

type ProcessResult = {
  success: boolean;
  // TYPE ISSUE: data is optional AND nullable — redundant
  data?: DataRecord | null;
  error?: string;
};

export class DataProcessor {
  private buffer: DataRecord[] = [];
  private maxRetries = 3;

  async process(records: DataRecord[]): Promise<ProcessResult[]> {
    const results: ProcessResult[] = [];

    for (const record of records) {
      try {
        const result = await this.processOne(record);
        results.push({ success: true, data: result });
      } catch {
        // SILENT FAILURE: Error is completely swallowed.
        // No logging, no error message preserved, no alert.
        // The caller sees success:false but has no idea what happened.
        results.push({ success: false });
      }
    }

    return results;
  }

  private async processOne(record: DataRecord): Promise<DataRecord> {
    // Validate
    if (!record.id) {
      throw new Error("Missing record ID");
    }

    // Transform
    const transformed = await this.transform(record);

    // Persist
    await this.save(transformed);

    return transformed;
  }

  private async transform(record: DataRecord): Promise<DataRecord> {
    try {
      const parsed = JSON.parse(record.payload);
      return { ...record, payload: parsed, status: "processed" };
    } catch {
      // SILENT FAILURE: If payload isn't valid JSON, silently
      // return the original record with a "processed" status.
      // Downstream consumers think it was processed successfully.
      return { ...record, status: "processed" };
    }
  }

  private async save(record: DataRecord): Promise<void> {
    try {
      await fetch("/api/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      // SILENT FAILURE: No check on response.ok or status code.
      // A 500 response is treated as success.
    } catch {
      // SILENT FAILURE: Network error is completely swallowed.
      // Record is lost with no indication to the caller.
    }
  }

  async processWithRetry(record: DataRecord): Promise<ProcessResult> {
    let lastError: Error | undefined;

    for (let attempt = 0; attempt < this.maxRetries; attempt++) {
      try {
        const result = await this.processOne(record);
        return { success: true, data: result };
      } catch (e) {
        lastError = e as Error;
        // ISSUE: No exponential backoff, no jitter
        // This hammers the server on transient failures
        await new Promise((r) => setTimeout(r, 100));
      }
    }

    // At least this one reports the error... but only the last one
    return { success: false, error: lastError?.message };
  }

  // TEST COVERAGE GAP: No tests for:
  // - Empty records array
  // - Records with missing fields
  // - Concurrent calls to process()
  // - Buffer overflow scenarios
  // - Network timeout during save()
}
