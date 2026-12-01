import { getDefaultStore } from "jotai";
import { videoTitleAtom } from "../atoms/animeAtom";
import { launcherAtom } from "../atoms/settingsAtom";

import { buildPlayUrl, findLauncher } from "./launchers";
import { showNotice } from "./notice";

const store = getDefaultStore();

export const animeToMpv = (url) => {
    const title = `巴哈姆特動畫瘋 | ${store.get(
        videoTitleAtom
    )} | ani2mpv Yotsuba`;

    const { scheme, handler } = findLauncher(store.get(launcherAtom));
    console.log(`ani2mpv: 使用 ${scheme}:// 開啟 MPV`);

    window.location.href = buildPlayUrl(scheme, url, title);

    /*
     * 瀏覽器不會告訴網頁連結有沒有被開啟，沒裝 handler 時會毫無反應
     *
     */
    showNotice(
        `已送出 ${scheme}:// 連結。MPV 沒有開啟的話，請確認已安裝 ${handler}`
    );
};
