export function redactPHI(text: string): string {
    // Simple regex based redaction for demo and privacy compliance
    return text
        // Redact full names (e.g., John Doe) while preserving a leading "Patient " prefix
        .replace(/\b(Patient\s)?[A-Z][a-z]+\s[A-Z][a-z]+\b/g, (_match, prefix: string | undefined) =>
            prefix ? 'Patient [REDACTED NAME]' : '[REDACTED NAME]',
        )
        .replace(/\b\d{2}\/\d{2}\/\d{4}\b/g, '[REDACTED DOB]') // Matches MM/DD/YYYY
        .replace(/\b(?:MRN|RM|Room|Bed)\s*#?[A-Z0-9-]{2,8}\b/ig, '[REDACTED ID]')
        .replace(/\b\d{3}-\d{2}-\d{4}\b/g, '[REDACTED SSN]'); // Basic SSN
}
