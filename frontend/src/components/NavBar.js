import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LOGO_URL, LANGUAGES_HOME, NAV_LINKS } from "../data/site";
import { getLocaleFromPathname, navCopy } from "../data/translations";
const routeKeyMap = {
    "/": "home",
    "/about-us": "about",
    "/services": "services",
    "/emerging-markets-research": "emergingMarkets",
    "/market-strategy": "marketStrategy",
    "/strategic-alliances": "strategicAlliances",
    "/contract-management": "contractManagement",
    "/our-presence": "ourPresence",
    "/blog": "blog",
    "/our-team": "ourTeam",
    "/contact-us": "contactUs",
};
export default function NavBar({ languages = LANGUAGES_HOME }) {
    const [servicesOpen, setServicesOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { pathname } = useLocation();
    const locale = getLocaleFromPathname(pathname);
    const normalizePath = (path) => {
        const withoutLocale = path.replace(/^\/pt-br|^\/es/, "") || "/";
        return withoutLocale === "" ? "/" : withoutLocale;
    };
    const getLocalizedPath = (path) => {
        const currentLocale = getLocaleFromPathname(pathname);
        const localePrefix = currentLocale === "pt" ? "/pt-br" : currentLocale === "es" ? "/es" : "";
        const cleanPath = path === "/" ? "/" : path;
        if (!localePrefix || cleanPath === "/") {
            return cleanPath;
        }
        return `${localePrefix}${cleanPath}`;
    };
    const isActive = (path) => normalizePath(pathname) === normalizePath(getLocalizedPath(path));
    const translatedNavLinks = NAV_LINKS.map((item) => {
        if (item.children) {
            return {
                ...item,
                label: item.label,
                children: item.children.map((child) => ({
                    ...child,
                    label: navCopy[locale][routeKeyMap[child.path] ?? "home"],
                })),
            };
        }
        return {
            ...item,
            label: navCopy[locale][routeKeyMap[item.path] ?? "home"],
        };
    });
    return (_jsxs("header", { className: "w-full bg-white relative z-20", children: [_jsxs("div", { className: "max-w-6xl mx-auto flex items-center justify-between px-6 py-4", children: [_jsx(Link, { to: getLocalizedPath("/"), className: "shrink-0", children: _jsx("img", { src: LOGO_URL, alt: "The Jai Group", className: "h-16 w-auto" }) }), _jsxs("nav", { className: "hidden lg:flex items-center gap-5 text-[12px] font-semibold uppercase tracking-[0.12em]", children: [translatedNavLinks.map((item) => item.children ? (_jsxs("div", { className: "relative", onMouseEnter: () => setServicesOpen(true), onMouseLeave: () => setServicesOpen(false), children: [_jsx("button", { type: "button", className: "text-jai-grey hover:text-jai-orange transition-colors text-[12px] uppercase", children: item.label }), servicesOpen && (_jsx("div", { className: "absolute left-0 top-full pt-2 w-56", children: _jsx("div", { className: "bg-white shadow-lg border border-gray-100 py-2 normal-case tracking-normal text-sm font-normal", children: item.children.map((child) => (_jsx(Link, { to: getLocalizedPath(child.path), className: `block px-4 py-2 hover:text-jai-orange ${isActive(child.path) ? "text-jai-orange font-semibold" : "text-gray-600"}`, children: child.label }, child.label))) }) }))] }, item.label)) : (_jsx(Link, { to: getLocalizedPath(item.path), className: isActive(item.path)
                                    ? "text-jai-orange text-[12px]"
                                    : "text-jai-grey hover:text-jai-orange transition-colors text-[12px]", children: item.label }, item.label))), _jsx("div", { className: "flex items-center gap-2 pl-3 ml-1", children: languages.map((lang) => (_jsx(Link, { to: lang.path, title: lang.label, children: _jsx("img", { src: lang.flag, alt: lang.label, className: "h-5 w-5 rounded-full object-cover" }) }, lang.label))) })] }), _jsx("button", { type: "button", className: "lg:hidden text-gray-700", onClick: () => setMobileOpen((v) => !v), "aria-label": "Toggle menu", children: _jsx("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: _jsx("path", { d: "M4 6h16M4 12h16M4 18h16", strokeLinecap: "round" }) }) })] }), mobileOpen && (_jsx("div", { className: "lg:hidden border-t border-gray-100 px-6 py-4 space-y-3 text-sm font-semibold uppercase tracking-wide text-jai-grey", children: translatedNavLinks.map((item) => (_jsxs("div", { children: [_jsx(Link, { to: getLocalizedPath(item.path), className: `block ${isActive(item.path) ? "text-jai-orange" : ""}`, children: item.label }), item.children && (_jsx("div", { className: "pl-4 mt-2 space-y-2 normal-case font-normal", children: item.children.map((child) => (_jsx(Link, { to: getLocalizedPath(child.path), className: `block ${isActive(child.path) ? "text-jai-orange" : "text-gray-500"}`, children: child.label }, child.label))) }))] }, item.label))) }))] }));
}
