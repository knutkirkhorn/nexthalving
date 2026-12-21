'use client';

import {useEffect} from 'react';

export function HalvingConfetti({
	height,
	interval,
}: {
	height: number;
	interval: number;
}) {
	useEffect(() => {
		// Limit live checks to roughly three days either side of a halving
		const target = Math.round(height / interval) * interval;
		const controller = new AbortController();
		const {signal} = controller;
		let timer: ReturnType<typeof setTimeout>;
		async function checkHalving() {
			try {
				const response = await fetch(
					`https://mempool.space/api/v1/blocks/${target}`,
					{signal},
				);
				// A future block height returns an empty list
				const [block] = response.ok ? await response.json() : [];
				if (block?.height === target) {
					const halvingDay = new Date(block.timestamp * 1000).toDateString();
					if (halvingDay === new Date().toDateString()) {
						const {default: confetti} = await import('canvas-confetti');
						if (!signal.aborted) {
							void confetti({
								particleCount: 150,
								spread: 100,
								disableForReducedMotion: true,
							});
						}
					}
					return;
				}
			} catch {
				// Retry transient network failures while the page is open
			}
			if (!signal.aborted) {
				timer = setTimeout(checkHalving, 60_000);
			}
		}

		if (
			target > 0 &&
			Math.abs(height - target) <= 432 &&
			!matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			void checkHalving();
		}
		return () => {
			controller.abort();
			clearTimeout(timer);
		};
	}, [height, interval]);

	return <></>;
}
