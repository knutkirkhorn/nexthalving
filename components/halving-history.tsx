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
		<section className="mt-10 w-full max-w-md">
			<h2 className="mb-3 text-center font-semibold">Previous halvings</h2>
			<ul className="divide-y text-sm tabular-nums">
				{halvings.map(({height, date, subsidy}) => (
					<li
						key={height}
						className="flex flex-wrap items-center justify-between gap-1 py-3"
					>
						<time dateTime={date}>{dateFormat.format(new Date(date))}</time>
						<span className="text-muted-foreground">
							Block {height.toLocaleString('en-US')}
						</span>
						<span className="font-medium">
							<span className="sr-only">New block subsidy </span>
							{subsidy} BTC
						</span>
					</li>
				))}
			</ul>
		</section>
	);
}
