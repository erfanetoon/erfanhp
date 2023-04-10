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
                en: ["OpenSans", "IRANSans", "Arial", "sans-serif"],
                "numeric-fa": [
                    "IRANSansFaNum",
                    "IRANSans",
                    "Arial",
                    "sans-serif",
                ],
                "numeric-en": ["OpenSans", "IRANSans", "Arial", "sans-serif"],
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

