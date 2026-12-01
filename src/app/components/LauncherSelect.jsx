import React from "react";
import Box from "@mui/material/Box";

import { useAtom } from "jotai";
import { launcherAtom } from "../../atoms/settingsAtom";

import { LAUNCHERS, resolveScheme } from "../../utils/launchers";

export default function LauncherSelect() {
    const [launcher, setLauncher] = useAtom(launcherAtom);

    return (
        <Box
            component="label"
            sx={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                marginTop: "20px",
                color: "white",
                fontSize: "13px",
            }}
        >
            開啟方式
            <Box
                component="select"
                value={resolveScheme(launcher)}
                onChange={(event) => setLauncher(event.target.value)}
                sx={{
                    color: "white",
                    backgroundColor: "black",
                    border: "2px solid white",
                    borderRadius: "5px",
                    padding: "6px 8px",
                    fontSize: "14px",
                    cursor: "pointer",
                }}
            >
                {LAUNCHERS.map(({ scheme, label }) => (
                    <option key={scheme} value={scheme}>
                        {label}
                    </option>
                ))}
            </Box>
        </Box>
    );
}
