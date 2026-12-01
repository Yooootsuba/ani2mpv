import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import "./overrides/fetch";
import "./overrides/monitorUrlChange";
import "./overrides/monitorVideoTitle";

console.log("ani2mpv: 載入 main.jsx");

let reactRoot = null;
let appContainer = null;
const observer = new MutationObserver(syncApp);

function syncApp() {
    const target = document.querySelector(".ncc-choose-btn");
    observer.disconnect();

    if (!target) {
        if (reactRoot) {
            reactRoot.unmount();
            appContainer.remove();
            reactRoot = null;
            appContainer = null;
        }

        observer.observe(document, { childList: true, subtree: true });
        return;
    }

    if (!reactRoot) {
        appContainer = document.createElement("div");
        appContainer.id = "ani2mpv-root";
        target.after(appContainer);
        reactRoot = ReactDOM.createRoot(appContainer);
        reactRoot.render(<App />);
    } else if (target.nextSibling !== appContainer) {
        target.after(appContainer);
    }

    // 只監聽掛載點的祖先，避免播放器內部的 DOM 更新觸發全頁搜尋。
    for (let parent = target.parentNode; parent; parent = parent.parentNode) {
        observer.observe(parent, { childList: true });
    }
}

syncApp();
