"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
const HeroPage = () => {
	const router = useRouter();
	const techStacks = ["React", "Next.js"];

	return (
		<motion.section
			initial={{ opacity: 0, y: 30 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ staggerChildren: 0.2, duration: 3, ease: "easeOut" }}
			className="h-screen flex flex-col justify-center items-center text-center bg-gray-100"
		>
			<motion.h1
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				className="text-5xl font-bold mb-4"
			>
				안녕하세요 <br />
				포트폴리오
				<motion.span
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					className="text-[#C8102E] inline-block "
				>
					홈페이지
				</motion.span>
				입니다.
			</motion.h1>
			{/* 뱃지 대신쓸꺼  */}
			<div className="flex flex-wrap justify-center gap-2 mt-6">
				{techStacks.map((tech, index) => (
					<div
						key={index}
						className="bg-[#F9F9F9] text-gray-700 hover:bg-[#C8102E] hover:text-white transition-colors duration-300"
					>
						{tech}
					</div>
				))}
			</div>
			<motion.p
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				className="text-lg text-gray-600 max-w-xl"
			>
				뭐라고쓸지 고민중
			</motion.p>
			<motion.button
				className="bg-[#C8102E] text-white px-4 py-2 rounded-xl hover:bg-[#A00D26]"
				whileHover={{ scale: 1.02 }}
				onClick={() => router.push("/projects")}
			>
				프로젝트 보러가기
			</motion.button>
		</motion.section>
	);
};

export default HeroPage;
