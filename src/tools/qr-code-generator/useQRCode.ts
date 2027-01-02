import { type MaybeRef, get } from '@vueuse/core';
import QRCode, { type QRCodeErrorCorrectionLevel, type QRCodeToDataURLOptions } from 'qrcode';
import { isRef, ref, watch } from 'vue';

export function useQRCode({
  text,
  color: { background, foreground },
  errorCorrectionLevel,
  options,
}: {
  text: MaybeRef<string>
  color: { foreground: MaybeRef<string>; background: MaybeRef<string> }
  errorCorrectionLevel?: MaybeRef<QRCodeErrorCorrectionLevel>
  options?: QRCodeToDataURLOptions
}) {
  const qrcode = ref('');
  let generation = 0;

  watch(
    [text, background, foreground, errorCorrectionLevel].filter(isRef),
    async () => {
      const currentGeneration = ++generation;
      const value = get(text)?.trim() ?? '';

      if (!value) {
        // Clear the previous code instead of leaving a stale, downloadable QR.
        qrcode.value = '';
        return;
      }

      try {
        const dataUrl = await QRCode.toDataURL(value, {
          color: {
            dark: get(foreground),
            light: get(background),
            ...options?.color,
          },
          errorCorrectionLevel: get(errorCorrectionLevel) ?? 'M',
          ...options,
        });

        if (currentGeneration === generation) {
          qrcode.value = dataUrl;
        }
      }
      catch {
        // e.g. text too long for a QR code: clear instead of keeping the old code.
        if (currentGeneration === generation) {
          qrcode.value = '';
        }
      }
    },
    { immediate: true },
  );

  return { qrcode };
}
