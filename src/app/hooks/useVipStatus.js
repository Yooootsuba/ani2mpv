import { useEffect } from "react";
import { useAtom } from "jotai";
import { vipAtom } from "../../atoms/animeAtom";
import { apiGetToken } from "../../api/api";
import { apiError, showError } from "../../utils/notice";

export function useVipStatus() {
    const [vip, setVip] = useAtom(vipAtom);

    useEffect(() => {
        if (vip == null) {
            apiGetToken(
                (response) => {
                    if (apiError(response)) {
                        showError("取得會員資訊失敗", apiError(response));
                        return;
                    }

                    setVip(response.data.vip);
                },
                (error) => showError("取得會員資訊失敗", error)
            );
        }
    }, [vip]);

    return { vip, setVip };
}
