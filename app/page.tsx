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
		<main className="bg-background flex min-h-screen flex-col items-center px-16 py-4">
			<Header />
			<p className="mt-0 mb-2 font-semibold text-gray-500 md:mt-32">
				Time until next Bitcoin halving
			</p>
			<Suspense fallback={<HalvingCountdownSkeleton />}>
				<HalvingCountdown />
				<HalvingProgress />
			</Suspense>
			<HalvingHistory />
		</main>
	);
}
