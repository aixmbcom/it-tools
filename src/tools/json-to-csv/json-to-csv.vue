<script setup lang="ts">
import JSON5 from 'json5';
import { convertArrayToCsv } from './json-to-csv.service';
import type { UseValidationRule } from '@/composable/validation';
import { withDefaultOnError } from '@/utils/defaults';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function transformer(value: string) {
  return withDefaultOnError(() => {
    if (value.trim() === '') {
      return '';
    }
    const parsed = JSON5.parse(value);
    // A single object is treated as a one-row table instead of silently
    // producing an empty output.
    const array = Array.isArray(parsed) ? parsed : isRecord(parsed) ? [parsed] : null;
    if (!array || !array.every(isRecord)) {
      return '';
    }
    return convertArrayToCsv({ array });
  }, '');
}

const rules: UseValidationRule<string>[] = [
  {
    validator: (v: string) => v === '' || JSON5.parse(v),
    message: 'Provided JSON is not valid.',
  },
  {
    validator: (v: string) => {
      if (v.trim() === '') {
        return true;
      }
      const parsed = JSON5.parse(v);
      return isRecord(parsed) || (Array.isArray(parsed) && parsed.every(isRecord));
    },
    message: 'JSON must be an object or an array of objects to convert to CSV.',
  },
];
</script>

<template>
  <format-transformer
    input-label="Your raw JSON"
    input-placeholder="Paste your raw JSON here..."
    output-label="CSV version of your JSON"
    :input-validation-rules="rules"
    :transformer="transformer"
  />
</template>
