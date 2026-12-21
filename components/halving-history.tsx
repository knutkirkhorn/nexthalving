import React from 'react';

const halvings = [
	{height: 840_000, date: '2024-04-20', subsidy: 3.125},
	{height: 630_000, date: '2020-05-11', subsidy: 6.25},
	{height: 420_000, date: '2016-07-09', subsidy: 12.5},
	{height: 210_000, date: '2012-11-28', subsidy: 25},
];

const dateFormat = new Intl.DateTimeFormat('en-US', {
	dateStyle: 'medium',
	timeZone: 'UTC',
});

export function HalvingHistory() {
	return (
		<section className="mt-12 w-full max-w-lg sm:mt-16">
			<h2 className="mb-4 text-center text-lg font-semibold">
				Previous halvings
			</h2>
			<ul className="divide-y text-sm tabular-nums">
				{halvings.map(({height, date, subsidy}) => (
					<li
						key={height}
						className="grid grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1 py-4 min-[400px]:grid-cols-[1fr_auto_1fr]"
					>
						<time dateTime={date}>{dateFormat.format(new Date(date))}</time>
						<span className="text-muted-foreground row-start-2 min-[400px]:row-auto">
							Block {height.toLocaleString('en-US')}
						</span>
						<span className="col-start-2 row-span-2 row-start-1 text-right font-medium min-[400px]:col-auto min-[400px]:row-auto">
							<span className="sr-only">New block subsidy </span>
							{subsidy} BTC
						</span>
					</li>
				))}
			</ul>
		</section>
	);
}
