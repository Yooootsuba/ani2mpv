import { atomWithStorage } from "jotai/utils";

import { DEFAULT_SCHEME } from "../utils/launchers";

/*
 * 使用者選擇的 MPV 開啟方式，存在動畫瘋網域的 localStorage
 *
 * getOnInit 讓 store.get() 在元件掛載前也能讀到已儲存的值
 *
 */
export const launcherAtom = atomWithStorage(
    "ani2mpv:launcher",
    DEFAULT_SCHEME,
    undefined,
    { getOnInit: true }
);
