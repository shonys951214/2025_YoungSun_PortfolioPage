"use client";
import { motion } from "framer-motion";
import {
	CircleCheck,
	CloudUpload,
	CodeXml,
	Flag,
	Pencil,
	Wrench,
} from "lucide-react";

const RoadmapPage = () => {
	const skills = [
		{ name: "HTML", level: 90, experience: "1 Year" },
		{ name: "CSS", level: 85, experience: "1 Year" },
		{ name: "JavaScript", level: 70, experience: "6 Months" },
		{ name: "React", level: 60, experience: "3 Months" },
		{ name: "Next.js", level: 50, experience: "2 Months" },
	];

	const learningSkills = [
		{ name: "TypeScript", level: 40, experience: "1 Month" },
		{ name: "Zustand", level: 35, experience: "1 Month" },
		{ name: "Vercel", level: 30, experience: "1 Month" },
	];

	const futureSkills = ["Java", "Python", "Express.js", "MariaDB", "MySQL"];
	const tools = [
		{ name: "VS Code", info: "주 개발 환경" },
		{ name: "GitHub", info: "버전 관리 및 협업" },
		{ name: "Postman", info: "API 테스트 및 디버깅" },
		{ name: "Figma", info: "UI/UX 디자인" },
		{ name: "Notion", info: "기술 노트 및 일정 관리" },
		{ name: "ChatGPT", info: "문제 해결 및 학습 보조" },
	];
	const goals = [
		{
			period: "단기 목표 (3개월)",
			icon: "📘",
			list: [
				"Next.js 프로젝트 3개 완성",
				"백엔드 공부",
				"알고리즘 문제 100개 풀기",
			],
		},
		{
			period: "중기 목표 (6개월)",
			icon: "🚀",
			list: [
				"풀스택 프로젝트 완성",
				"팀 협업 경험 쌓기",
				"오픈소스 기여 시작",
			],
		},
		{
			period: "장기 목표 (1년)",
			icon: "🏆",
			list: ["1인분하기", "기술 블로그 운영", "주니어 멘토링 시작"],
		},
	];
	return (
		<motion.section
			initial={{ opacity: 0, y: 30 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 1 }}
			className="min-h-screen bg-white py-20 pt-32"
		>
			<div className="max-w-7xl mx-auto px-6 text-center">
				<motion.h2
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.3 }}
					className="text-4xl font-bold mb-6"
				>
					성장 로드맵
				</motion.h2>
				<motion.p
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.5 }}
					className="text-gray-600 max-w-2xl mx-auto"
				>
					끊임없이 학습하고 성장하며, 더 나은 개발자가 되기 위해
					노력하고 있습니다.
				</motion.p>
			</div>

			{/* 현재 & 학습중 */}
			<div className="flex max-w-7xl mx-auto px-10 flex-col lg:flex-row gap-6">
				{[
					{
						title: "사용하는 기술",
						icon: <CircleCheck />,
						data: skills,
					},
					{
						title: "학습중인 기술",
						icon: <Pencil />,
						data: learningSkills,
					},
				].map((section, idx) => (
					<motion.div
						key={idx}
						initial={{ opacity: 0, y: 40 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, delay: idx * 0.2 }}
						className="flex-1 w-full mt-16 p-8 bg-[#F9F9F9] hover:shadow-xl transition-all duration-500 rounded-2xl border border-gray-200"
					>
						<h3 className="flex items-center gap-5 text-2xl font-semibold mb-8">
							<div className="p-3 bg-white rounded-xl shadow-sm text-[#C8102E]">
								{section.icon}
							</div>
							{section.title}
						</h3>
						{section.data.map((skill, i) => (
							<motion.div
								key={i}
								initial={{ opacity: 0, x: -20 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ delay: i * 0.1 }}
								className="mb-6"
							>
								<div className="flex justify-between mb-2">
									<span className="text-gray-700 font-medium">
										{skill.name}
									</span>
									<span className="text-[#C8102E] font-semibold">
										{skill.level}%
									</span>
								</div>
								<div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
									<motion.div
										initial={{ width: 0 }}
										whileInView={{
											width: `${skill.level}%`,
										}}
										viewport={{ once: true }}
										transition={{ duration: 1 }}
										className="h-2 bg-[#C8102E]"
									/>
								</div>
								<p className="text-sm text-gray-500 mt-1">
									{skill.experience}
								</p>
							</motion.div>
						))}
					</motion.div>
				))}
			</div>

			{/* 배우고 싶은 기술 & 사용중인 도구 */}
			<div className="flex max-w-7xl mx-auto px-10 flex-col lg:flex-row gap-6 mt-8">
				{/* 배우고 싶은 기술 */}
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8 }}
					className="flex-1 w-full p-8 bg-[#F9F9F9] hover:shadow-xl transition-all duration-500 rounded-2xl border border-gray-200"
				>
					<h3 className="flex items-center gap-5 text-2xl font-semibold mb-8">
						<div className="p-3 bg-white rounded-xl shadow-sm text-[#C8102E]">
							<CloudUpload />
						</div>
						배우고 싶은 기술
					</h3>
					<div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
						{futureSkills.map((item, i) => (
							<motion.div
								key={i}
								initial={{ opacity: 0, scale: 0.8 }}
								whileInView={{ opacity: 1, scale: 1 }}
								viewport={{ once: true }}
								transition={{ delay: i * 0.05 }}
								className="border p-2 border-[#C8102E] text-[#C8102E] hover:bg-[#C8102E] hover:text-white rounded-xl py-2 text-sm font-medium cursor-pointer transition-all duration-300"
							>
								{item}
							</motion.div>
						))}
					</div>
				</motion.div>

				{/* 사용중인 도구 */}
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.2 }}
					className="flex-1 w-full p-8 bg-[#F9F9F9] hover:shadow-xl transition-all duration-500 rounded-2xl border border-gray-200"
				>
					<h3 className="flex items-center gap-5 text-2xl font-semibold mb-8">
						<div className="p-3 bg-white rounded-xl shadow-sm text-[#C8102E]">
							<Wrench />
						</div>
						사용 중인 도구
					</h3>
					<div className="space-y-4">
						{tools.map((tool, i) => (
							<motion.div
								key={i}
								initial={{ opacity: 0, x: -20 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ delay: 0.1 + i * 0.05 }}
								className="border-l-4 border-[#C8102E] pl-3 hover:translate-x-1 transition-all duration-300"
							>
								<p className="text-gray-700 font-medium">
									{tool.name}
								</p>
								<p className="text-xs text-gray-500">
									{tool.info}
								</p>
							</motion.div>
						))}
					</div>
				</motion.div>
			</div>

			<motion.div
				initial={{ opacity: 0, y: 40 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.8 }}
				className="flex max-w-7xl mx-auto p-10 flex-col gap-6 mt-8 bg-[#F9F9F9] hover:shadow-xl transition-all duration-500 rounded-2xl border border-gray-200"
			>
				<h3 className="flex items-center gap-5 text-2xl font-semibold ">
					<div className="p-3 bg-white rounded-xl shadow-sm text-[#C8102E]">
						<Flag />
					</div>
					성장 목표
				</h3>
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.8, delay: 0.2 }}
					className="grid md:grid-cols-3 gap-6"
				>
					{goals.map((goal, i) => (
						<motion.div
							key={i}
							initial={{ opacity: 0, x: -20 }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true }}
							transition={{ delay: 0.1 + i * 0.05 }}
							className="flex-1 w-full p-8 bg-[#F9F9F9] hover:shadow-xl transition-all duration-500 rounded-2xl border border-gray-200"
						>
							<h3 className="flex gap-2 text-lg font-semibold mb-4">
								<div>{goal.icon}</div>
								<div>{goal.period}</div>
							</h3>
							{goal.list.map((item, i) => (
								<div
									key={i}
									className="flex items-center gap-2 mt-3"
								>
									<span className="text-[#C8102E] text-m">
										<CodeXml />
									</span>
									<p className="text-gray-600">{item}</p>
								</div>
							))}
						</motion.div>
					))}
				</motion.div>
			</motion.div>
		</motion.section>
	);
};

export default RoadmapPage;
