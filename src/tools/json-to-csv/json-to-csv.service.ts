export { getHeaders, convertArrayToCsv };

function getHeaders({ array }: { array: Record<string, unknown>[] }): string[] {
  const headers = new Set<string>();

  array.forEach(item => Object.keys(item).forEach(key => headers.add(key)));

  return Array.from(headers);
}

function serializeValue(value: unknown): string {
  if (value === null) {
    return 'null';
  }

  if (value === undefined) {
    return '';
  }

  const valueAsString = typeof value === 'object' ? JSON.stringify(value) : String(value);

  // RFC 4180: fields containing a comma, double quote or line break must be
  // wrapped in double quotes, and inner double quotes are doubled ("").
  // Backslash-escaping (\" or \n) is not valid CSV and corrupts the data.
  if (/[",\r\n]/.test(valueAsString)) {
    return `"${valueAsString.replace(/"/g, '""')}"`;
  }

  return valueAsString;
}

function convertArrayToCsv({ array }: { array: Record<string, unknown>[] }): string {
  const headers = getHeaders({ array });

  const rows = array.map(item => headers.map(header => serializeValue(item[header])).join(','));

  return [headers.map(header => serializeValue(header)).join(','), ...rows].join('\n');
}
