/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Devs } from "@utils/constants";
import definePlugin from "@utils/types";

// Discord gates Phoenix (its new Rust client) behind two user experiments:
// "2026-11-phoenix-install" lets the updater fetch Phoenix, and
// "2026-11-phoenix-switch-entrypoint" shows Settings > Phoenix and, through requiresNitro, sends non-Nitro users to checkout.
// Both are only read on this client, so turning them on here is enough for the UI. The Phoenix build itself still comes from Discord's updater.
export default definePlugin({
    name: "KittyPhoenix",
    description: "Unlocks Discord Phoenix (Settings > Phoenix) for every account, not only Nitro.",
    authors: [Devs.Kittencord],
    kittencordOrigin: "original",
    enabledByDefault: true,
    tags: ["Utility"],
    patches: [
        {
            find: '"2026-11-phoenix-install"',
            replacement: {
                match: /(name:"2026-11-phoenix-install",.{0,30}defaultConfig:\{enabled:)!1/,
                replace: "$1!0"
            }
        },
        {
            find: '"2026-11-phoenix-switch-entrypoint"',
            replacement: [
                {
                    match: /(name:"2026-11-phoenix-switch-entrypoint",.{0,30}defaultConfig:\{enabled:)!1/,
                    replace: "$1!0"
                },
                {
                    // defaultConfig and the Nitro-only variation both say requiresNitro:!0
                    match: /(?<="2026-11-phoenix-switch-entrypoint".{0,200})requiresNitro:!0/g,
                    replace: "requiresNitro:!1"
                }
            ]
        }
    ]
});
