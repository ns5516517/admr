"use client";

import {
	createContext,
	useContext,
	useRef,
	type ReactNode,
} from "react";
import {
	motion,
	useReducedMotion,
	useScroll,
	useTransform,
	type MotionValue,
} from "motion/react";

const StaggerGridContext = createContext<MotionValue<number> | null>(null);

export function ScrollReveal({
	children,
	className,
	yOffset = 18,
}: {
	children: ReactNode;
	className?: string;
	yOffset?: number;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const prefersReducedMotion = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start 92%", "start 60%"],
	});
	const opacity = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
	const y = useTransform(scrollYProgress, [0, 0.85], [yOffset, 0]);

	return (
		<motion.div
			ref={ref}
			className={className}
			style={prefersReducedMotion ? undefined : { opacity, y }}
		>
			{children}
		</motion.div>
	);
}

export function ScrollStaggerGrid({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	const gridRef = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: gridRef,
		offset: ["start 92%", "end 78%"],
	});

	return (
		<StaggerGridContext.Provider value={scrollYProgress}>
			<div ref={gridRef} className={className}>
				{children}
			</div>
		</StaggerGridContext.Provider>
	);
}

function GridStaggeredItem({
	index,
	total,
	progress,
	yOffset,
	className,
	children,
}: {
	index: number;
	total: number;
	progress: MotionValue<number>;
	yOffset: number;
	className?: string;
	children: ReactNode;
}) {
	const prefersReducedMotion = useReducedMotion();
	const span = total <= 1 ? 1 : 0.32;
	const start = total <= 1 ? 0 : (index / (total - 1)) * (1 - span);
	const end = Math.min(start + span, 1);

	const opacity = useTransform(progress, [start, end], [0, 1]);
	const y = useTransform(progress, [start, end], [yOffset, 0]);

	return (
		<motion.div
			className={className}
			style={prefersReducedMotion ? undefined : { opacity, y }}
		>
			{children}
		</motion.div>
	);
}

function StandaloneScrollItem({
	yOffset,
	className,
	children,
}: {
	yOffset: number;
	className?: string;
	children: ReactNode;
}) {
	const itemRef = useRef<HTMLDivElement>(null);
	const prefersReducedMotion = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: itemRef,
		offset: ["start 94%", "start 55%"],
	});
	const opacity = useTransform(scrollYProgress, [0, 0.7], [0, 1]);
	const y = useTransform(scrollYProgress, [0, 0.7], [yOffset, 0]);

	return (
		<motion.div
			ref={itemRef}
			className={className}
			style={prefersReducedMotion ? undefined : { opacity, y }}
		>
			{children}
		</motion.div>
	);
}

export function ScrollStaggerItem({
	index = 0,
	total = 1,
	yOffset = 24,
	className,
	children,
}: {
	index?: number;
	total?: number;
	yOffset?: number;
	className?: string;
	children: ReactNode;
}) {
	const progress = useContext(StaggerGridContext);

	if (progress) {
		return (
			<GridStaggeredItem
				index={index}
				total={total}
				progress={progress}
				yOffset={yOffset}
				className={className}
			>
				{children}
			</GridStaggeredItem>
		);
	}

	return (
		<StandaloneScrollItem yOffset={yOffset} className={className}>
			{children}
		</StandaloneScrollItem>
	);
}
