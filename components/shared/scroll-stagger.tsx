"use client";

import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const desktopMediaQuery = "(min-width: 64rem)";
const tabletMediaQuery = "(min-width: 48rem)";

const subscribeMedia = (query: string) => (callback: () => void) => {
	const media = window.matchMedia(query);
	media.addEventListener("change", callback);
	return () => media.removeEventListener("change", callback);
};

const subscribeDesktop = subscribeMedia(desktopMediaQuery);
const subscribeTablet = subscribeMedia(tabletMediaQuery);
const isDesktopViewport = () => window.matchMedia(desktopMediaQuery).matches;
const isTabletViewport = () => window.matchMedia(tabletMediaQuery).matches;
const serverFalse = () => false;

export function useViewportTier() {
	const isDesktop = useSyncExternalStore(
		subscribeDesktop,
		isDesktopViewport,
		serverFalse,
	);
	const isTablet = useSyncExternalStore(
		subscribeTablet,
		isTabletViewport,
		serverFalse,
	);
	return { isDesktop, isTablet };
}

export function getServiceGridStaggerStep(
	index: number,
	isDesktop: boolean,
	isTablet: boolean,
) {
	if (index === 0) return 0;
	if (isDesktop) {
		if (index <= 2) return index - 1;
		return (index - 3) % 3;
	}
	if (isTablet) {
		return (index - 1) % 2;
	}
	return 0;
}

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

export function ScrollStaggerItem({
	staggerStep = 0,
	yOffset = 24,
	className,
	children,
}: {
	staggerStep?: number;
	yOffset?: number;
	className?: string;
	children: ReactNode;
}) {
	const itemRef = useRef<HTMLDivElement>(null);
	const prefersReducedMotion = useReducedMotion();
	const { scrollYProgress } = useScroll({
		target: itemRef,
		offset: ["start 94%", "start 55%"],
	});

	const start = staggerStep * 0.16;
	const end = Math.min(start + 0.58, 1);
	const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
	const y = useTransform(scrollYProgress, [start, end], [yOffset, 0]);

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
