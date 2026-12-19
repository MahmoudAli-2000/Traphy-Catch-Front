import { EN } from './en';
import { NL } from './nl';

function mergeTranslations(
  fallback: Record<string, any>,
  translations: Record<string, any>
): Record<string, any> {
  const result: Record<string, any> = { ...fallback };

  for (const [key, value] of Object.entries(translations)) {
    if (
      value &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      fallback[key] &&
      typeof fallback[key] === 'object'
    ) {
      result[key] = mergeTranslations(fallback[key], value);
    } else {
      result[key] = value;
    }
  }

  return result;
}

export const HL = mergeTranslations(EN as Record<string, any>, NL as Record<string, any>);
