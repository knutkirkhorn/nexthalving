import React, {Suspense} from 'react';

import {
	HalvingCountdown,
	HalvingProgress,
} from '@/components/halving-countdown';
import {HalvingCountdownSkeleton} from '@/components/halving-countdown-skeleton';
import {HalvingHistory} from '@/components/halving-history';
import Header from '@/components/header';

export default function Home() {
	return (
		<main className="bg-background flex min-h-screen flex-col items-center px-4 pt-4 pb-12 sm:px-10 lg:px-16">
			<Header />
			<h1 className="text-muted-foreground mt-4 mb-6 text-center font-semibold sm:text-lg md:mt-[clamp(1rem,10vh,8rem)]">
				Time until next Bitcoin halving
			</h1>
			<Suspense fallback={<HalvingCountdownSkeleton />}>
				<HalvingCountdown />
				<HalvingProgress />
			</Suspense>
			<HalvingHistory />
		</main>
	);
}
