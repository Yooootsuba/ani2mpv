#!/bin/sh
#
# 安裝或移除 ani2mpv-handler（ani2mpv:// 連結處理程式）
#
#   ./install.sh               安裝到 ~/.local
#   ./install.sh --uninstall   移除
#

set -eu

here=$(cd "$(dirname "$0")" && pwd)
bin_dir="${XDG_BIN_HOME:-$HOME/.local/bin}"
app_dir="${XDG_DATA_HOME:-$HOME/.local/share}/applications"
desktop="ani2mpv-handler.desktop"

case "${1:-}" in
    "") ;;
    --uninstall)
        rm -f "$bin_dir/ani2mpv-handler" "$app_dir/$desktop"
        update-desktop-database "$app_dir" 2>/dev/null || true
        echo "已移除 ani2mpv-handler"
        exit 0
        ;;
    *)
        echo "用法：$0 [--uninstall]" >&2
        exit 2
        ;;
esac

if ! command -v xdg-mime >/dev/null 2>&1; then
    echo "找不到 xdg-mime，請先安裝 xdg-utils" >&2
    exit 1
fi

mkdir -p "$bin_dir" "$app_dir"
cp "$here/ani2mpv-handler" "$bin_dir/ani2mpv-handler"
chmod 755 "$bin_dir/ani2mpv-handler"

# Exec 用絕對路徑，~/.local/bin 不在桌面環境的 PATH 裡也能用
cat >"$app_dir/$desktop" <<EOF
[Desktop Entry]
Type=Application
Name=ani2mpv handler
Comment=Open ani2mpv:// links from ani.gamer.com.tw in mpv
Exec="$bin_dir/ani2mpv-handler" %u
Terminal=false
NoDisplay=true
MimeType=x-scheme-handler/ani2mpv;
EOF

# xdg-mime 會寫入 mimeapps.list，資料夾不存在時會失敗
mkdir -p "${XDG_CONFIG_HOME:-$HOME/.config}"
xdg-mime default "$desktop" x-scheme-handler/ani2mpv
update-desktop-database "$app_dir" 2>/dev/null || true

echo "已安裝 ani2mpv-handler：$bin_dir/ani2mpv-handler"
if ! command -v mpv >/dev/null 2>&1; then
    echo "注意：PATH 裡找不到 mpv，請安裝 mpv，或在" \
        "${XDG_CONFIG_HOME:-$HOME/.config}/ani2mpv/handler.conf 設定 mpv=路徑"
fi
