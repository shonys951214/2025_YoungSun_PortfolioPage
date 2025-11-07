"use client";
import { motion } from "framer-motion";
import {
	Heart,
	Lightbulb,
	Code,
	Rocket,
	BookOpen,
	Users,
	Target,
	Trophy,
} from "lucide-react";

const AboutPage = () => {
	const aboutCards = [
		{
			icon: Heart,
			title: "개발을 시작한 이유",
			content:
				"사용자에게 가치를 전달하고, 문제를 해결하는 과정에서 느끼는 성취감이 저를 개발자의 길로 이끌었습니다. 코드 한 줄 한 줄이 누군가의 일상을 더 편리하게 만든다는 생각에 큰 보람을 느낍니다.",
		},
		{
			icon: Lightbulb,
			title: "가치관",
			content:
				"끊임없는 학습과 성장을 추구하며, 협업을 통해 더 나은 결과를 만들어내는 것을 중요하게 생각합니다. 실패를 두려워하지 않고, 매 순간을 배움의 기회로 삼습니다.",
		},
		{
			icon: Code,
			title: "좋아하는 기술",
			content:
				"React의 컴포넌트 기반 아키텍처와 Next.js의 강력한 기능들을 활용하여 최적화된 웹 애플리케이션을 만드는 것을 좋아합니다. 특히 사용자 경험을 개선하는 인터랙티브한 UI를 구현하는 것에 큰 흥미를 느낍니다.",
		},
		{
			icon: Rocket,
			title: "개발 철학",
			content:
				'깨끗하고 유지보수 가능한 코드 작성, 사용자 중심의 UI/UX 설계, 그리고 끊임없는 개선을 지향합니다. "완벽한 코드는 없다"는 생각으로 항상 더 나은 방법을 모색합니다.',
		},
	];

	const timeline = [
		{
			year: "2025.08",
			title: "풀스택 국비과정 수업 시작",
			description: "풀스택 개발자가 되기위한 첫과정",
		},
		{
			year: "2025.09",
			title: "기초 프론트엔드 수업",
			description: "HTML, CSS, Javascript 수업",
		},
		{
			year: "2025.10",
			title: "첫 클론페이지 프로젝트 완성",
			description:
				"팀원세명과 깃허브를 활용한 공동작업, Torriden 클론페이지 완성",
		},
		{
			year: "2025.11",
			title: "React, Node.js, Next.js 수업 시작",
			description: "리액트를 활용한 개인 포트폴리오 사이트 제작",
		},
	];

	const interests = [
		{ icon: BookOpen, label: "기술 블로그 읽기", color: "text-blue-500" },
		{ icon: Users, label: "개발 커뮤니티 활동", color: "text-green-500" },
		{ icon: Target, label: "코드 리뷰", color: "text-purple-500" },
		{ icon: Trophy, label: "알고리즘 문제 풀이", color: "text-yellow-500" },
	];

	const values = [
		"사용자 중심 사고",
		"깔끔한 코드",
		"지속적인 학습",
		"효율적인 협업",
		"적극적인 소통",
		"문제 해결 능력",
	];

	return (
		<section id="about" className="min-h-screen bg-white py-20 pt-32">
			<div className="max-w-7xl mx-auto px-6">
				<motion.div
					initial={{ opacity: 0, y: 50 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					className="text-center mb-16"
				>
					<h2 className="mb-4">내 소개</h2>
					<p className="text-gray-600 max-w-2xl mx-auto">
						사용자의 경험을 최우선으로 생각하는 풀스택 개발자
						손영선입니다. 매일 조금씩 성장하며, 더 나은 웹을 만들기
						위해 노력하고 있습니다.
					</p>
				</motion.div>
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.2 }}
					className="mb-16"
				>
					<div className="p-8 md:p-12 rounded-2xl shadow-lg border border-gray-200 bg-[#F9F9F9]">
						<div className="grid md:grid-cols-3 gap-8 items-center">
							<div className="md:col-span-1">
								<div className="w-48 h-48 mx-auto rounded-full bg-linear-to-br from-[#C8102E] to-[#A00D26] p-1">
									<div className="w-full h-full rounded-full bg-white flex items-center justify-center">
										<div className="text-center">
											<div className="text-[#C8102E] mb-2">
												손영선
											</div>
											<p className="text-gray-600">
												Full-Stack Developer
											</p>
										</div>
									</div>
								</div>
							</div>
							<div className="md:col-span-2">
								<h3 className="mb-4">풀스택 개발자를 꿈꾸는</h3>
								<p className="text-gray-700 mb-6 leading-relaxed">
									안녕하세요! 사용자에게 즐거운 경험을
									제공하는 웹 애플리케이션을 만드는 것이 저의
									목표입니다. 단순히 화면에 보이는 것을
									구현하는 것을 넘어, 사용자의 니즈를 파악하고
									직관적인 인터페이스를 설계하는 것에 큰
									관심을 가지고 있습니다.
								</p>
								<div className="flex flex-wrap gap-2">
									{values.map((value, index) => (
										<div
											key={index}
											className="bg-white text-gray-700 hover:bg-[#C8102E] hover:text-white transition-colors duration-300"
										>
											{value}
										</div>
									))}
								</div>
							</div>
						</div>
					</div>
				</motion.div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
					{aboutCards.map((card, index) => {
						const Icon = card.icon;
						return (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 50 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{
									duration: 0.6,
									delay: 0.3 + index * 0.1,
								}}
							>
								<div className="p-6 h-full hover:shadow-lg transition-all duration-300 border border-gray-200 rounded-2xl bg-[#F9F9F9]">
									<div className="flex items-start gap-4">
										<div className="p-3 bg-white rounded-xl shadow-sm">
											<Icon className="w-6 h-6 text-[#C8102E]" />
										</div>
										<div className="flex-1">
											<h3 className="mb-3">
												{card.title}
											</h3>
											<p className="text-gray-600 leading-relaxed">
												{card.content}
											</p>
										</div>
									</div>
								</div>
							</motion.div>
						);
					})}
				</div>

				{/* Timeline */}
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.7 }}
					className="mb-16"
				>
					<h2 className="text-center mb-12">성장 과정</h2>
					<div className="max-w-4xl mx-auto">
						{timeline.map((item, index) => (
							<motion.div
								key={index}
								initial={{
									opacity: 0,
									x: index % 2 === 0 ? -50 : 50,
								}}
								animate={{ opacity: 1, x: 0 }}
								transition={{
									duration: 0.6,
									delay: 0.8 + index * 0.1,
								}}
								className="relative pl-8 pb-12 border-l-2 border-[#C8102E] last:pb-0"
							>
								<div className="absolute left-[-9px] top-0 w-4 h-4 bg-[#C8102E] rounded-full border-4 border-white" />
								<div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200">
									<span className="text-[#C8102E] mb-2 inline-block">
										{item.year}
									</span>
									<h4 className="mb-2">{item.title}</h4>
									<p className="text-gray-600">
										{item.description}
									</p>
								</div>
							</motion.div>
						))}
					</div>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 1.2 }}
				>
					<h2 className="text-center mb-12">관심사 & 활동</h2>
					<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
						{interests.map((interest, index) => {
							const Icon = interest.icon;
							return (
								<motion.div
									key={index}
									initial={{ opacity: 0, scale: 0.9 }}
									animate={{ opacity: 1, scale: 1 }}
									transition={{
										duration: 0.4,
										delay: 1.3 + index * 0.1,
									}}
								>
									<div className="p-8 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 border border-gray-200 rounded-2xl bg-[#F9F9F9]">
										<Icon
											className={`w-12 h-12 mx-auto mb-4 ${interest.color}`}
										/>
										<p className="text-gray-700">
											{interest.label}
										</p>
									</div>
								</motion.div>
							);
						})}
					</div>
				</motion.div>
			</div>
		</section>
	);
};

export default AboutPage;
