import englandFlag from "../assets/britain.webp";
import brazilFlag from "../assets/brazil.webp";
import spainFlag from "../assets/spainflag.svg";
import logoUrl from "../assets/jaigrouplogonavbar.png";
export const LOGO_URL = logoUrl;
export const NAV_LINKS = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about-us" },
    { label: "Services", path: "/services" },
    { label: "Our Presence", path: "/our-presence" },
    { label: "Blog", path: "/blog" },
    { label: "Our Team", path: "/our-team" },
    { label: "Contact Us", path: "/contact-us" },
    { label: "Admin", path: "/admin" },
];
export const LANGUAGES_HOME = [
    {
        label: "English",
        path: "/",
        flag: englandFlag,
    },
    {
        label: "Portuguese (Brazil)",
        path: "/pt-br",
        flag: brazilFlag,
    },
    {
        label: "Spanish",
        path: "/es",
        flag: spainFlag,
    },
];
export const LANGUAGES_ABOUT = [
    {
        label: "English",
        path: "/about-us",
        flag: englandFlag,
    },
    {
        label: "Portuguese (Brazil)",
        path: "/pt-br/about-us",
        flag: brazilFlag,
    },
    {
        label: "Spanish",
        path: "/es/about-us",
        flag: spainFlag,
    },
];
export const OFFICES = [
    {
        country: "India",
        lines: ["190B, Ground Floor, Pocket-IV,", "Garud Apartments, Mayur Vihar-I,", "Delhi – 110091"],
        phone: "+91 9790975245",
        telHref: "tel:+919790975245",
    },
    {
        country: "Brazil",
        lines: ["Avenida Brigadeiro Faria Lima, 4900,", "4th floor, 412,", "São Paulo – SP"],
        phone: "+55 11 3254-3524",
        telHref: "tel:+553290678245",
    },
    {
        country: "Mexico",
        lines: ["Mexico City", "Calz Acoxpa, 524, Nº 202", "Col. Prado Coapa II – CDMX, 14357"],
        phone: "+52 55 56782127",
        telHref: "tel:+525556782127",
    },
];
