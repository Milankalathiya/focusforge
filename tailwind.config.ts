import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                beige: {
                    50: "#FDFBF7",
                    100: "#F9F5EE",
                    200: "#F5F0E8",
                    300: "#EDE4D4",
                    400: "#DDD0BA",
                    500: "#C8B89A",
                },
                sage: {
                    50: "#F0F4F1",
                    100: "#DCE8DE",
                    200: "#B8D1BB",
                    300: "#8FB494",
                    400: "#6B8F71",
                    500: "#526D57",
                    600: "#3E5241",
                },
                stone: {
                    50: "#F5F4F2",
                    100: "#E8E4DC",
                    200: "#D0CAC0",
                    300: "#B0A898",
                    400: "#8C8278",
                    500: "#6B6158",
                    600: "#504840",
                },
                ink: {
                    900: "#1A1A1A",
                    800: "#2C2C2C",
                    700: "#3D3D3D",
                    600: "#4F4F4F",
                    500: "#666666",
                },
            },
            fontFamily: {
                sans: ["Inter", "system-ui", "sans-serif"],
                display: ["'Plus Jakarta Sans'", "Inter", "sans-serif"],
            },
            animation: {
                "fade-in": "fadeIn 0.5s ease-out",
                "slide-up": "slideUp 0.4s ease-out",
                "pulse-soft": "pulseSoft 2s ease-in-out infinite",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                slideUp: {
                    "0%": { opacity: "0", transform: "translateY(16px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                pulseSoft: {
                    "0%, 100%": { opacity: "1" },
                    "50%": { opacity: "0.6" },
                },
            },
        },
    },
    plugins: [],
};

export default config;
