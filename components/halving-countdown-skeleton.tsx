import React from 'react';

import {Skeleton} from './ui/skeleton';

function TimePartSkeleton({label}: {label: string}) {
	return (
		<div className="flex flex-col items-center gap-2">
			<Skeleton className="h-9 w-10 rounded-md sm:h-12 sm:w-14" />
			<span className="text-muted-foreground text-[11px] font-medium min-[360px]:text-xs sm:text-base sm:tracking-wide">
				{label}
			</span>
		</div>
	);
}

export async function HalvingCountdownSkeleton() {
	return (
		<div className="grid w-full max-w-lg grid-cols-5 gap-y-7 text-3xl font-bold tabular-nums sm:gap-y-8 sm:text-5xl">
			<TimePartSkeleton label="years" />
			<TimePartSkeleton label="days" />
			<TimePartSkeleton label="hours" />
			<TimePartSkeleton label="minutes" />
			<TimePartSkeleton label="seconds" />
			<Skeleton className="col-span-full mx-auto h-5 w-40" />
			<Skeleton className="col-span-full h-10 w-full" />
		</div>
	);
}
