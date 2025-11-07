import "./globals.css";
import Header from "@/src/Header";

export const metadata = {
	title: "YSPortfolio",
	description: "YS First Portfolio with next.js",
};

export default function RootLayout({ children }) {
	return (
		<html lang="ko">
			<body>
				<Header></Header>
				{children}
			</body>
		</html>
	);
}
