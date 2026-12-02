import "../../global.css";
import LocalFont from "next/font/local";
import ClientProviders from "./ClientProviders";

/** @type {import('next').Metadata} */
export const metadata = {
    title: "TuanAT",
    description: "Portfolio of Trần Anh Tuấn",
};

const calSans = LocalFont({
	src: "../../public/fonts/CalSans-SemiBold.ttf",
	variable: "--font-calsans",
});

export default function RootLayout({
	children,
}) {
	return (
		<html lang="en" className={calSans.variable} suppressHydrationWarning>
			<body suppressHydrationWarning>
				<ClientProviders>
					{children}
				</ClientProviders>
			</body>
		</html>
	);
}
