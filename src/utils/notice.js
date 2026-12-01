import { getDefaultStore } from "jotai";
import { noticeAtom } from "../atoms/animeAtom";

const store = getDefaultStore();

/*
 * 動畫瘋的 API 失敗時會回傳 { error: { code, message } }，
 * axios 的錯誤則是把回應放在 error.response.data
 *
 */
export const apiError = (response) => response?.data?.error ?? null;

const describeError = (error) => {
    const detail = apiError(error?.response) ?? error;
    const message = detail?.message || String(detail);

    return detail?.code ? `${message}（錯誤碼 ${detail.code}）` : message;
};

export const showNotice = (text) => {
    store.set(noticeAtom, { text, error: false });
};

export const showError = (action, error) => {
    console.error(`ani2mpv: ${action}`, error);
    store.set(noticeAtom, {
        text: `${action}：${describeError(error)}`,
        error: true,
    });
};

export const clearNotice = () => {
    store.set(noticeAtom, null);
};
