import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "FocusForge — Turn Your Brain Dump Into a Focused Day",
    description:
        "FocusForge is an AI-powered productivity execution engine that turns your brain dump into a structured, beautiful daily plan in 10 seconds. Built for students, freelancers, and creators.",
    keywords: ["productivity", "AI", "focus", "planning", "time blocking", "pomodoro"],
    openGraph: {
        title: "FocusForge — Turn Chaos Into a Clear, Executable Day",
        description: "AI-powered productivity for students, freelancers, and creators.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
            </head>
            <body className="antialiased">{children}</body>
        </html>
    );
}
