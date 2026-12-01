# ani2mpv

ani2mpv 是一個篡改猴插件，用於巴哈姆特動畫瘋，可以讓影片跳轉至本地的 MPV 播放器

![](https://github.com/Yooootsuba/ani2mpv/blob/main/src/assets/%E4%BB%98%E8%B2%BB%E6%9C%83%E5%93%A1.png)


## 功能

- 跳轉至本地 MPV 播放

- 搭配 ani2mpv-handler 使用時，不需要修改 mpv.conf

- 支援 [akiirui/mpv-handler](https://github.com/akiirui/mpv-handler) v0.4.0 以後的版本（也相容 v0.3.x）

- 檢查你是不是動畫瘋付費會員，如果不是，插件會自動模擬播放廣告的 API


## 安裝

1. 請確認你的電腦有安裝 MPV

2. 請確認你的瀏覽器有安裝 [Tampermonkey](https://www.tampermonkey.net/)

3. 點擊安裝 [ani2mpv](https://greasyfork.org/zh-TW/scripts/514856-ani2mpv)，或自行建置：`npm ci && npm run build`，再安裝 `dist/ani2mpv.user.js`

4. 安裝一個讓瀏覽器開啟 MPV 的 handler，二選一：

   - [ani2mpv-handler](#ani2mpv-handler推薦免改-mpvconf)（推薦，免改 mpv.conf）

   - [mpv-handler](#mpv-handler需改-mpvconf)（需改 mpv.conf）

5. 在動畫瘋「用 MPV 播放」按鈕下方的「開啟方式」選單，選擇你安裝的 handler（預設是 ani2mpv-handler，選擇會記住）


## 為什麼需要 handler？

巴哈姆特的 CDN 會檢查 `Origin: https://ani.gamer.com.tw` 這個 header，沒有就回傳 403，換成 `Referer` 也不行

瀏覽器沒辦法直接帶參數啟動 MPV，所以需要一個 handler 接收網頁送出的連結，再幫你開啟 MPV：

| 開啟方式 | 連結 | Origin header 由誰處理 |
| --- | --- | --- |
| ani2mpv-handler | `ani2mpv://` | handler 直接加在 MPV 命令列，不用改 mpv.conf |
| mpv-handler v0.4.0+ | `mpv-handler://` | mpv-handler 只能傳 `referrer`，必須寫在 mpv.conf |
| mpv-handler v0.3.x | `mpv://` | 同上 |

三種連結都使用 mpv-handler 的格式：`<scheme>://play/<URL-safe Base64 影片網址>/?v_title=<URL-safe Base64 標題>`


## ani2mpv-handler（推薦，免改 mpv.conf）

和 [external-player](https://github.com/LuckyPuppy514/external-player) 的做法一樣，由 handler 在 MPV 命令列帶上 Origin header，所以不需要動 mpv.conf

為了安全，handler 只接受 `https://bahamut.akamaized.net/` 的影片網址，其他網站送來的 `ani2mpv://` 連結會被拒絕

### Linux

下載本專案後執行：

```
./handler/linux/install.sh
```

會把 `ani2mpv-handler` 安裝到 `~/.local/bin`，並註冊 `ani2mpv://` 連結

如果 mpv 不在 PATH 裡，可以建立 `~/.config/ani2mpv/handler.conf` 指定路徑：

```
mpv=/path/to/mpv
```

移除：

```
./handler/linux/install.sh --uninstall
```

### Windows

1. 把 `handler/windows` 資料夾放到固定的位置（安裝後不要再移動）

2. 如果 mpv 不在 PATH 裡，編輯 `config.ini` 設定 mpv 的路徑，例如：

   - mpv：`mpv=C:\Program Files\mpv\mpv.exe`

   - mpv.net：`mpv=C:\Program Files\mpv.net\mpvnet.exe`

   - MPV Lazy：`mpv=D:\MPV_lazy\mpv.exe`

3. 執行 `install.bat` 註冊 `ani2mpv://` 連結（只寫入目前使用者的登錄檔，不需要系統管理員權限）

移除：執行 `uninstall.bat`

handler 是 PowerShell 腳本，開啟影片時可能會有命令視窗一閃而過


## mpv-handler（需改 mpv.conf）

請前往 [akiirui/mpv-handler](https://github.com/akiirui/mpv-handler) 安裝

- v0.4.0 以後：「開啟方式」選擇 `mpv-handler v0.4.0+`

- v0.3.x：「開啟方式」選擇 `mpv-handler v0.3.x`

從 v0.3.x 升級到 v0.4.0 以後，需要依照 mpv-handler 的說明重新註冊協定

mpv-handler 沒辦法替 MPV 帶上 Origin header，所以還需要修改 mpv.conf，見下方說明

### MPV 設定檔資料夾

以下是每種 MPV 的設定檔資料夾位置

- [mpv.net](https://mpv.io/)  ```%APPDATA%\mpv.net```

- [mpv.net_CM](https://www.lckp.top/thing/mpvnet_cm/)  ```<your_mpv.net_CM_directory>\portable_config```

- [MPV Lazy](https://github.com/hooke007/MPV_lazy)  ```<your_mpv_lazy_directory>\portable_config```

- Linux MPV 使用者  ```~/.config/mpv```

### MPV 設定檔

找到設定檔資料夾後，請在資料夾底下的 mpv.conf 檔案最後一行加入：

```
http-header-fields="origin: https://ani.gamer.com.tw"
```

如果你的資料夾底下真的沒有 mpv.conf，也可以從本專案下載一份：

https://github.com/Yooootsuba/ani2mpv/blob/main/mpv/mpv.conf


## 首次安裝 Tampermonkey

如果你是使用 Chrome 瀏覽器，在首次安裝 Tampermonkey 可能會遇到以下問題：

Please enable developer mode to allow userscript injection. Click here for more info how to do this.

https://www.tampermonkey.net/faq.php#Q209

Chrome 瀏覽器需要你到 chrome://extensions 開啟開發者模式，這樣 Tampermonkey 才能順利運行


## License

MIT License

建立至 [vite-plugin-monkey](https://github.com/lisonge/vite-plugin-monkey) 框架的 React 專案
