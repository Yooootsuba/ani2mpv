<#
ani2mpv-handler（Windows）

開啟 ani2mpv:// 連結：把動畫瘋的影片網址交給 mpv，並在命令列帶上
巴哈姆特 CDN 要求的 Origin header，所以不需要修改 mpv.conf

連結格式（和 mpv-handler 相同，只有 scheme 不同）：

  ani2mpv://play/<URL-safe Base64 影片網址>/?v_title=<URL-safe Base64 標題>

只接受 https://bahamut.akamaized.net/ 的影片網址，其他網站傳來的連結一律拒絕

mpv 的路徑設定在同資料夾的 config.ini

此檔案必須保存為 UTF-8 with BOM，Windows PowerShell 5.1 才能正確讀取中文
#>
param([string]$Link = '')

$ErrorActionPreference = 'Stop'

$Origin = 'https://ani.gamer.com.tw'
$CdnPrefix = 'https://bahamut.akamaized.net/'
$Config = Join-Path $PSScriptRoot 'config.ini'

function Show-Error([string]$Message) {
    Add-Type -AssemblyName System.Windows.Forms
    [void][System.Windows.Forms.MessageBox]::Show($Message, 'ani2mpv', 'OK', 'Error')
    exit 1
}

# URL-safe Base64（沒有 padding）解碼
function ConvertFrom-Base64Url([string]$Text) {
    if ($Text -notmatch '^[A-Za-z0-9_-]+\z' -or $Text.Length % 4 -eq 1) {
        throw '不是合法的 URL-safe Base64'
    }
    $Text = $Text.Replace('-', '+').Replace('_', '/')
    $Text += '=' * ((4 - $Text.Length % 4) % 4)
    [System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String($Text))
}

# 依照 Windows 命令列的規則替參數加上引號
function ConvertTo-CommandLineArg([string]$Arg) {
    $escaped = $Arg -replace '(\\*)"', '$1$1\"'
    $escaped = $escaped -replace '(\\+)\z', '$1$1'
    '"' + $escaped + '"'
}

try {
    if ($Link -notmatch '^ani2mpv://play/([A-Za-z0-9_-]+)/?(?:\?(.*))?\z') {
        throw "不支援的連結：$Link"
    }
    $encodedUrl = $Matches[1]
    $query = $Matches[2]

    $url = ConvertFrom-Base64Url $encodedUrl
    if (-not $url.StartsWith($CdnPrefix, [System.StringComparison]::Ordinal)) {
        throw "只接受巴哈姆特 CDN 的影片網址：$url"
    }
    # 只允許可見的 ASCII 字元（不含空白）
    if ($url -cnotmatch '^[\x21-\x7e]+\z') {
        throw '影片網址含有不合法的字元'
    }

    $title = ''
    if ($query) {
        foreach ($param in $query.Split('&')) {
            if ($param.StartsWith('v_title=')) {
                $title = ConvertFrom-Base64Url $param.Substring('v_title='.Length)
            }
        }
    }
    $title = $title -replace '[\x00-\x1f\x7f]', ''
} catch {
    Show-Error $_.Exception.Message
}

$mpv = 'mpv.exe'
if (Test-Path -LiteralPath $Config) {
    foreach ($line in Get-Content -LiteralPath $Config -Encoding UTF8) {
        if ($line -match '^\s*mpv\s*=\s*(.+?)\s*$') {
            $mpv = $Matches[1].Trim('"')
        }
    }
}

$mpvArgs = @("--http-header-fields=Origin: $Origin")
if ($title) {
    $mpvArgs += "--force-media-title=$title"
}
$mpvArgs += '--'
$mpvArgs += $url

$argLine = ($mpvArgs | ForEach-Object { ConvertTo-CommandLineArg $_ }) -join ' '

try {
    Start-Process -FilePath $mpv -ArgumentList $argLine
} catch {
    Show-Error "無法啟動 mpv：$mpv`n`n$($_.Exception.Message)`n`n請在 config.ini 設定 mpv 的路徑：`n$Config"
}
