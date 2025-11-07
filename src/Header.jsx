"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { navItems } from "./headerAtom/Header";

const Header = () => {
	const pathname = usePathname();
	const router = useRouter();

	const handleClick = (href) => {
		if (href.startsWith("#")) {
			const el = document.querySelector(href);
			if (el) el.scrollIntoView({ behavior: "smooth" });
		} else {
			router.push(href);
		}
	};

	return (
		<motion.header
			initial={{ opacity: 0, y: -20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
			className="fixed w-full top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200"
		>
			<nav className="flex max-w-[1440px] w-full mx-auto items-center justify-between px-8 py-4">
				<div
					className="font-bold text-xl cursor-pointer"
					onClick={() => handleClick("/")}
				>
					손영선로고
				</div>

				<ul className="flex gap-8 relative">
					{navItems.map((item) => (
						<li key={item.href} className="relative">
							<button
								onClick={() => handleClick(item.href)}
								className={`transition-colors duration-300 ${
									pathname === item.href
										? "text-[#C8102E] font-semibold"
										: "text-gray-700 hover:text-[#C8102E]"
								}`}
							>
								{item.label}
							</button>

							{pathname === item.href && (
								<motion.div
									layoutId="underline"
									className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8102E] rounded"
									transition={{
										type: "spring",
										stiffness: 400,
										damping: 30,
									}}
								/>
							)}
						</li>
					))}
				</ul>
			</nav>
		</motion.header>
	);
};

export default Header;
