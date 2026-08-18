import apiBase from "./apiBase";

import { getDefaultStore } from "jotai";
import { videoSnAtom } from "../atoms/animeAtom";

const store = getDefaultStore();
const device = animefun.getdeviceid();

/*
 * 開始播放廣告
 * GET https://ani.gamer.com.tw/ajax/videoCastcishu.php
 *
 */
export function apiStartAd(onSuccess, onError) {
    apiBase(onSuccess, onError, "GET", "https://ani.gamer.com.tw/ajax/videoCastcishu.php", {
        s: getAd()[0],
        sn: store.get(videoSnAtom),
    });
}

/*
 * 結束播放廣告
 * GET https://ani.gamer.com.tw/ajax/videoCastcishu.php
 *
 */
export function apiEndAd(onSuccess, onError) {
    apiBase(onSuccess, onError, "GET", "https://ani.gamer.com.tw/ajax/videoCastcishu.php", {
        s: getAd()[0],
        sn: store.get(videoSnAtom),
        ad: "end",
    });
}

/*
 * 取得影片的 M3U8 資訊（這是一個跨來源 API）
 * GET https://api.gamer.com.tw/anime/v1/video_src.php
 *
 */
export function apiGetM3U8(onSuccess, onError) {
    apiBase(onSuccess, onError, "GET", "https://api.gamer.com.tw/anime/v1/video_src.php", {
        videoSn: store.get(videoSnAtom),
        deviceid: device,
        deviceTypeUseCases: "1",
    });
}

/*
 * 取得使用者的 VIP 資訊
 * GET https://ani.gamer.com.tw/ajax/token.php
 *
 */
export function apiGetToken(onSuccess, onError) {
    apiBase(onSuccess, onError, "GET", "https://ani.gamer.com.tw/ajax/token.php", {
        sn: store.get(videoSnAtom),
        device: device,
    });
}
