"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export default function SmoothScroll() {
	const pathname = usePathname();
	const lenisRef = useRef<Lenis | undefined>(undefined);

	useEffect(() => {
		const preference = matchMedia(REDUCED_MOTION_QUERY);

		const destroyLenis = () => {
			lenisRef.current?.destroy();
			lenisRef.current = undefined;
		};

		const createLenis = () => {
			destroyLenis();
			if (preference.matches) return;
			lenisRef.current = new Lenis({ autoRaf: true });
		};

		const settleScrollForControl = (event: Event) => {
			const lenis = lenisRef.current;
			if (lenis?.isScrolling !== "smooth" || !(event.target instanceof Element)) {
				return;
			}
			if (event.target.closest("form, [data-lenis-prevent]")) {
				lenis.scrollTo(lenis.actualScroll, { immediate: true });
			}
		};

		const isHomeIntroActive = () =>
			document.documentElement.hasAttribute("data-home-intro-pending") ||
			Boolean(document.querySelector("dialog[data-home-intro][open]"));

		const onIntroDone = () => {
			createLenis();
		};

		if (isHomeIntroActive()) {
			window.addEventListener("admr:home-intro-done", onIntroDone, {
				once: true,
			});
		} else {
			createLenis();
		}

		document.addEventListener("pointerdown", settleScrollForControl, {
			capture: true,
		});
		document.addEventListener("focusin", settleScrollForControl);
		preference.addEventListener("change", createLenis);

		return () => {
			window.removeEventListener("admr:home-intro-done", onIntroDone);
			document.removeEventListener("pointerdown", settleScrollForControl, {
				capture: true,
			});
			document.removeEventListener("focusin", settleScrollForControl);
			preference.removeEventListener("change", createLenis);
			destroyLenis();
		};
	}, []);

	useEffect(() => {
		lenisRef.current?.resize();
	}, [pathname]);

	return null;
}
