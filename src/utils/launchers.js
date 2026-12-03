import { Base64 } from "js-base64";

/*
 * 開啟本地 MPV 的方式
 *
 * 三種都使用 mpv-handler 的連結格式，只有 scheme 不同：
 *
 *   <scheme>://play/<影片網址>/?v_title=<標題>
 *
 * 巴哈姆特的 CDN 只認 Origin header（Referer 不行），
 * mpv-handler 沒辦法替 mpv 帶上 Origin，所以要在 mpv.conf 設定，
 * ani2mpv-handler 則會自己在命令列帶上，不用改 mpv.conf
 *
 */
export const LAUNCHERS = [
    {
        scheme: "ani2mpv",
        label: "ani2mpv-handler（免改 mpv.conf）",
        handler: "ani2mpv-handler",
    },
    {
        scheme: "mpv-handler",
        label: "mpv-handler v0.4.0+（需改 mpv.conf）",
        handler: "mpv-handler v0.4.0+",
    },
    {
        scheme: "mpv",
        label: "mpv-handler v0.3.x（需改 mpv.conf）",
        handler: "mpv-handler v0.3.x",
    },
];

export const DEFAULT_SCHEME = LAUNCHERS[0].scheme;

/*
 * 設定值不認得（例如舊版留下的）就退回預設值
 *
 */
export const resolveScheme = (scheme) =>
    LAUNCHERS.some((launcher) => launcher.scheme === scheme)
        ? scheme
        : DEFAULT_SCHEME;

export const findLauncher = (scheme) =>
    LAUNCHERS.find((launcher) => launcher.scheme === resolveScheme(scheme));

/*
 * mpv-handler 要求 URL-safe Base64 且不要 padding，
 * Base64.encodeURI 剛好就是這個格式，也能正確處理中文標題
 *
 */
export const buildPlayUrl = (scheme, videoUrl, title) =>
    `${resolveScheme(scheme)}://play/${Base64.encodeURI(
        videoUrl
    )}/?v_title=${Base64.encodeURI(title)}`;
