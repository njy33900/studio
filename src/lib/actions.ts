'use server';

import { improveTextContext } from '@/ai/flows/improve-text-context';
import type { ImproveTextContextInput } from '@/ai/flows/improve-text-context';

export async function getImprovedText(input: ImproveTextContextInput): Promise<string> {
  try {
    const result = await improveTextContext(input);
    return result.improvedText;
  } catch (error) {
    console.error('Error improving text context:', error);
    throw new Error('AI 기능을 실행하는 동안 오류가 발생했습니다.');
  }
}
