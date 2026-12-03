import React from "react";
import Box from "@mui/material/Box";

/*
 * wrap：提示和錯誤訊息比較長，允許換行，避免超出播放器
 *
 */
export default function MessageBox({ text, error = false, wrap = false }) {
    return (
        <Box
            sx={{
                color: error ? "#FF8A80" : "white",
                marginTop: "20px",
                fontSize: "15px",
                fontWeight: "bold",
                whiteSpace: wrap ? "normal" : "nowrap",
                maxWidth: wrap ? "320px" : "none",
                overflowWrap: "anywhere",
            }}
        >
            {text}
        </Box>
    );
}
