import { getDefaultStore } from "jotai";
import { videoUrlAtom } from "../../atoms/animeAtom";

import { apiGetM3U8 } from "../../api/api";
import { apiError, showError } from "../../utils/notice";

const store = getDefaultStore();

export const getM3U8 = () => {
    apiGetM3U8(
        (response) => {
            const videoUrl =
                response.data?.data?.srcUseCases?.[0]?.src?.playlist;

            if (!videoUrl) {
                showError(
                    "取得影片網址失敗",
                    apiError(response) ?? new Error("回應中沒有影片網址")
                );
                return;
            }

            console.log(`ani2mpv: 影片 M3U8 ${videoUrl}`);
            store.set(videoUrlAtom, videoUrl);
        },
        (error) => showError("取得影片網址失敗", error)
    );
};
