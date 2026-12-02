import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Footer from "./Footer";
import NavBar from "./NavBar";
import Newsletter from "./Newsletter";
export default function SiteLayout({ children, showNewsletter = true, languages, }) {
    return (_jsxs("div", { className: "min-h-screen bg-white text-gray-800", children: [_jsx(NavBar, { languages: languages }), children, showNewsletter && _jsx(Newsletter, {}), _jsx(Footer, {})] }));
}
