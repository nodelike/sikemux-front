import { ANDROID, APPLE, LINUX, WINDOWS, type Mark } from "./marks";
import { APP_STORE_URL, type Release } from "./release";
import type { Copy } from "../i18n/en";

type Platform = keyof Copy["download"];

interface Offer {
    mark: Mark;
    href: string;
}

export const downloadLink = (release: Release) => ({
    href: release.dmgUrl,
    "data-download": true,
    "data-dmg": release.dmgUrl,
    "data-appimage": release.appImageUrl,
    "data-exe": release.exeUrl,
});

export function visitorPlatform(): Platform {
    const agent = navigator.userAgent;
    if (/android/i.test(agent)) return "android";
    if (/iphone|ipad|ipod/i.test(agent)) return "iphone";
    // iPadOS asks for desktop pages and reads as a Mac, but no Mac has a touch screen.
    if (/macintosh/i.test(agent)) return navigator.maxTouchPoints > 1 ? "iphone" : "mac";
    if (/windows/i.test(agent)) return "windows";
    if (/linux|x11|cros/i.test(agent)) return "linux";
    return "mac";
}

function offerFor(platform: Platform, link: HTMLAnchorElement): Offer {
    switch (platform) {
        case "mac":
            return { mark: APPLE, href: link.dataset.dmg ?? link.href };
        case "linux":
            return { mark: LINUX, href: link.dataset.appimage ?? link.href };
        case "iphone":
            return { mark: APPLE, href: APP_STORE_URL };
        case "android":
            return { mark: ANDROID, href: "/phone" };
        case "windows":
            return { mark: WINDOWS, href: link.dataset.exe ?? link.href };
    }
}

export function pointDownloads() {
    const platform = visitorPlatform();
    for (const link of document.querySelectorAll<HTMLAnchorElement>("a[data-download]")) {
        const offer = offerFor(platform, link);
        link.href = offer.href;
        link.dataset.platform = platform;
        const label = link.querySelector("span");
        if (label) label.textContent = (JSON.parse(link.dataset.labels!) as Copy["download"])[platform];
        const icon = link.querySelector("svg");
        if (!icon) continue;
        icon.setAttribute("viewBox", offer.mark.viewBox);
        icon.querySelector("path")?.setAttribute("d", offer.mark.path);
    }
}
