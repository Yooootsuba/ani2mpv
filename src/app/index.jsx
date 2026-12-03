import React from "react";

import Page from "./components/Page";

import { apiStartAd } from "../api/api";

import { useAnime } from "./hooks/useAnime";
import { useAd } from "./hooks/useAd";
import { useVipStatus } from "./hooks/useVipStatus";
import { useVideoAlert } from "./hooks/useVideoAlert";
import { useVideoSnEffect } from "./hooks/useVideoSnEffect";

import { animeToMpv } from "../utils/animeToMpv";

import { useAtom, useAtomValue } from "jotai";
import { noticeAtom, videoUnlockedAtom } from "../atoms/animeAtom";

import { getM3U8 } from "./services/getM3U8";
import { apiError, clearNotice, showError } from "../utils/notice";

export default function Ani2Mpv() {
    /*
     * 第一次進頁面初始化動畫瘋標題和 videoSn
     *
     */
    useAnime();

    /*
     * videoSn 變更代表換頁，在這裡處理換頁邏輯
     *
     */
    const { videoSn } = useVideoSnEffect();

    /*
     * 廣告計時器
     *
     */
    const { ad, setAd } = useAd();

    /*
     * 雖然外面會自動抓 VIP 資訊，但如果真的錯過了，這裡會重新抓一次
     *
     */
    const { vip } = useVipStatus();

    /*
     * 影片的 M3U8 Url 被設定時，自動跳轉到 MPV
     *
     */
    const { videoUrl } = useVideoAlert();

    /*
     * 該影片是否需要觀看廣告的狀態
     *
     */
    const [videoUnlocked, setVideoUnlocked] = useAtom(videoUnlockedAtom);

    /*
     * "用 MPV 播放" 的按鈕的 Handler
     *
     * 如果使用者不是付費會員，會模擬播放廣告
     *
     */
    const onClick = () => {
        /*
         * 清掉上一次的提示或錯誤訊息
         *
         */
        clearNotice();

        /*
         * videoUrl 已經有了就直接播放
         *
         */
        if (videoUrl) {
            animeToMpv(videoUrl);
            return;
        }

        /*
         * 沒有 videoUrl，是 VIP 或已經看過廣告，可以直接取得 M3U8
         *
         */
        if (vip || videoUnlocked) {
            getM3U8();
            return;
        }

        /*
         * 沒有 videoUrl，不是 VIP 需要先過廣告關卡
         *
         */
        try {
            apiStartAd(
                (response) => {
                    if (apiError(response)) {
                        showError("開始廣告失敗", apiError(response));
                        return;
                    }

                    console.log("ani2mpv: 廣告開始");
                    setAd({ timer: 25, videoSn: videoSn });
                },
                (error) => showError("開始廣告失敗", error)
            );
        } catch (error) {
            // getAd() 是動畫瘋頁面提供的函式，網站改版時可能會不見
            showError("開始廣告失敗", error);
        }
    };

    /*
     * 有提示或錯誤訊息時，優先顯示
     *
     */
    const notice = useAtomValue(noticeAtom);

    /*
     * 文字方塊要顯示的內容
     *
     */
    if (vip == true) {
        var text = `你是付費會員！`;
    } else if (videoUnlocked) {
        var text = `不用觀看廣告即可播放`;
    } else if (vip == false && ad == null) {
        var text = `按下按鈕後自動觀看廣告`;
    } else if (vip == false && ad.timer > 0) {
        var text = `廣告播放中，還剩下 ${ad.timer} 秒`;
    } else if (vip == false && ad.timer == 0) {
        var text = `廣告播放完畢`;
    } else {
        var text = `取得會員資訊中 ...`;
    }

    return <Page onClick={onClick} text={text} notice={notice} />;
}
