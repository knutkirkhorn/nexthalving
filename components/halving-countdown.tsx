import React from 'react';

// TODO: rename
function TimePart({time, label}: {time: number; label: string}) {
	return (
		<div className="flex flex-col items-center gap-2">
			<span>{time}</span>
			<span className="text-muted-foreground text-[11px] font-medium min-[360px]:text-xs sm:text-base sm:tracking-wide">
				{label}
			</span>
		</div>
	);
}

const blocksBetweenHalvings = 210_000;
const averageBlockTime = 600;
const secondsInYear = 31_536_000;
const secondsInDay = 86_400;
const secondsInHour = 3600;

function calculateTimeUntilHalving(currentBlockHeight: number) {
	const blocksUntilHalving =
		blocksBetweenHalvings - (currentBlockHeight % blocksBetweenHalvings);
	const secondsUntilHalving = blocksUntilHalving * averageBlockTime;
	const years = Math.floor(secondsUntilHalving / secondsInYear);
	const days = Math.floor((secondsUntilHalving % secondsInYear) / secondsInDay);
	const hours = Math.floor(
		(secondsUntilHalving % secondsInDay) / secondsInHour,
	);
	const minutes = Math.floor((secondsUntilHalving % secondsInHour) / 60);
	const seconds = Math.floor(secondsUntilHalving % 60);

	return {years, days, hours, minutes, seconds};
}

async function getLatestBlock() {
	const blockHeightResponse = await fetch(
		'https://blockchain.info/latestblock',
		// Cache the result for 10 minutes - since Bitcoin has a new block every 10 minutes
		{next: {revalidate: averageBlockTime}},
	);
	return blockHeightResponse.json() as Promise<{height: number}>;
}

export async function HalvingCountdown() {
	const blockHeight = await getLatestBlock();
	const timeUntilHalving = calculateTimeUntilHalving(blockHeight.height);

	return (
		<div className="grid w-full max-w-lg grid-cols-5 gap-y-7 text-3xl font-bold tabular-nums sm:gap-y-8 sm:text-5xl">
			<TimePart time={timeUntilHalving.years} label="years" />
			<TimePart time={timeUntilHalving.days} label="days" />
			<TimePart time={timeUntilHalving.hours} label="hours" />
			<TimePart time={timeUntilHalving.minutes} label="minutes" />
			<TimePart time={timeUntilHalving.seconds} label="seconds" />
			<p className="text-muted-foreground col-span-full text-center text-sm font-medium">
				Current block{' '}
				<span className="text-foreground tabular-nums">
					{blockHeight.height.toLocaleString('en-US')}
				</span>
			</p>
		</div>
	);
}

export async function HalvingProgress() {
	const {height} = await getLatestBlock();
	const completed = height % blocksBetweenHalvings;
	const percentage =
		Math.floor((completed * 1000) / blocksBetweenHalvings) / 10;

	return (
		<label className="mt-7 w-full max-w-lg text-sm">
			<span className="flex justify-between gap-2">
				<span className="text-muted-foreground">Halving progress</span>
				<span className="font-medium tabular-nums">{percentage}%</span>
			</span>
			<progress
				className="mt-3 block h-2 w-full overflow-hidden rounded-full accent-orange-500"
				value={completed}
				max={blocksBetweenHalvings}
			/>
		</label>
	);
}
