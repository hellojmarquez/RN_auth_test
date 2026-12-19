export const TABS = [
	{ mode: 'POMO', label: 'Pomodoro' },
	{ mode: 'SHORT', label: 'Short break' },
	{ mode: 'BREAK', label: 'Break' },
] as const;

export type TimerMode = (typeof TABS)[number]['mode'];
export type tab = (typeof TABS)[number];
