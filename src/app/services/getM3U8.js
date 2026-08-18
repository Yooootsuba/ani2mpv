import { getDefaultStore } from "jotai";
import { videoUrlAtom } from "../../atoms/animeAtom";

import { apiGetM3U8 } from "../../api/api";

const store = getDefaultStore();

export const getM3U8 = () => {
    apiGetM3U8(
        (response) => {
            const videoUrl = response.data.data.srcUseCases[0].src.playlist
            console.log(`ani2mpv: 影片 M3U8 ${videoUrl}`);
            store.set(videoUrlAtom, videoUrl);
        },
        (error) => {}
    );
};
