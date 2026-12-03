import { atom } from "jotai";

export const vipAtom = atom(null);

export const adAtom = atom(null);
export const videoSnAtom = atom(null);
export const videoUrlAtom = atom(null);
export const videoTitleAtom = atom(null);
export const videoUnlockedAtom = atom(null);

/*
 * 要顯示在文字方塊的提示，會蓋過一般的狀態文字
 *
 * { text: string, error: boolean } 或 null
 *
 */
export const noticeAtom = atom(null);
