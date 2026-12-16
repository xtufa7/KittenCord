/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import type { Text as DiscordText } from "@vencord/discord-types";

import { Text, TextProps, TextSize, TextTag, TextWeight } from "./Text";
export * from "./Text";

// #region Old compatibility

/** @deprecated use `Text` from `@components/Text` instead */
export const BaseText = Text;
export type BaseTextProps<Tag extends TextTag = "div"> = TextProps<Tag>;

export const TextCompat: DiscordText = function TextCompat({ color, variant, ...restProps }) {
    const props = restProps as TextProps;
    if (variant) {
        const [left, right] = variant.split("/");
        if (left && right) {
            props.size = left.split("-").pop() as TextSize;
            props.weight = right as TextWeight;
        }
    }
    if (color) {
        props.style ??= {};
        props.style.color = `var(--${color}, var(--text-default))`;
    }
    return <Text {...props} />;
};

// #endregion
