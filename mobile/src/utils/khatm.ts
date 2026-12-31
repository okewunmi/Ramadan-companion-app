import type { KhatmPlan } from '@/types/api';
import { fromDayKey, startOfDay } from './date';

export const TOTAL_PAGES = 604;

export interface KhatmProgress {
  /** Day number of the plan, starting at 1 (capped at goalDays). */
  dayNumber: number;
  /** Pages that should be read by the end of today. */
  targetByToday: number;
  pagesPerDay: number;
  /** Positive when ahead of plan, negative when behind. */
  aheadBy: number;
  fraction: number;
  /** Pages left today to stay on plan. */
  leftToday: number;
}

export function khatmProgress(plan: KhatmPlan, now: Date): KhatmProgress {
  const elapsed = Math.round((startOfDay(now).getTime() - fromDayKey(plan.startedOn).getTime()) / 86_400_000);
  const dayNumber = Math.min(plan.goalDays, Math.max(1, elapsed + 1));
  const pagesPerDay = Math.ceil(TOTAL_PAGES / plan.goalDays);
  const targetByToday = Math.min(TOTAL_PAGES, pagesPerDay * dayNumber);
  return {
    dayNumber,
    targetByToday,
    pagesPerDay,
    aheadBy: plan.pagesRead - targetByToday,
    fraction: plan.pagesRead / TOTAL_PAGES,
    leftToday: Math.max(0, targetByToday - plan.pagesRead),
  };
}
