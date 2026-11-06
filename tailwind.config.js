/** @type {import('tailwindcss').Config} */

const plugin = require("tailwindcss/plugin");
const withTailwind = require("@erfanetoon/react-tailwind-ui/withTailwind");

module.exports = withTailwind({
    content: ["src/**/*.{tsx,ts,jsx,js}"],
    dark: "class",
    theme: {
        extend: {
            fontFamily: {
                fa: ["IRANSans", "Arial", "sans-serif"],
                en: ["Manrope", "IRANSans", "Arial", "sans-serif"],
                display: ["Fraunces", "IRANSans", "Georgia", "serif"],
                "numeric-fa": [
                    "IRANSansFaNum",
                    "IRANSans",
                    "Arial",
                    "sans-serif",
                ],
                "numeric-en": ["Manrope", "IRANSans", "Arial", "sans-serif"],
            },
            colors: {
                paper: "#f3eee4",
                ink: "#171411",
                copper: {
                    50: "#fbf4ee",
                    100: "#f4e4d4",
                    300: "#e7a57a",
                    500: "#c56a3a",
                    700: "#8d4522",
                },
                moss: {
                    500: "#1f6b56",
                    700: "#14493b",
                },
            },
            boxShadow: {
                card: "0 24px 60px -36px rgba(23, 20, 17, 0.45)",
            },
        },
    },
    plugins: [
        plugin(function ({ addUtilities }) {
            const newUtilities = {
                ".direction-ltr": {
                    direction: "ltr",
                },
                ".direction-rtl": {
                    direction: "rtl",
                },
            };

            addUtilities(newUtilities);
        }),
    ],
});

