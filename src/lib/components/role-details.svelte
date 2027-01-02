<script lang="ts">
	import { format, intervalToDuration, isValid } from 'date-fns';

	const {
		position,
		company,
		startDate,
		endDate,
	}: {
		position: string;
		company: string;
		startDate: string | number | Date;
		endDate: string | number | Date | null;
	} = $props();

	const formatDates = (
		startDate: string | number | Date,
		endDate: string | number | Date,
	) => {
		const formattedStart = format(new Date(startDate), 'MMM yyyy');
		const formattedEndDate = () => {
			if (isValid(new Date(endDate))) {
				return format(new Date(endDate), 'MMM yyyy');
			} else {
				return 'Present';
			}
		};
		const intervalEndDate = endDate === '' ? new Date() : endDate;
		const { years, months } = intervalToDuration({
			start: new Date(startDate),
			end: new Date(intervalEndDate),
		});
		const yearsAndMonths = () => {
			const intervalYears = years
				? `${years}${years === 1 ? 'yr' : 'yrs'}`
				: '';
			const intervalMonths = months
				? `${months}${months === 1 ? 'mo' : 'mos'}`
				: '';

			if (intervalYears === '' && intervalMonths !== '') {
				return `(${intervalMonths})`;
			}
			if (intervalYears !== '' && intervalMonths === '') {
				return `(${intervalYears})`;
			}
			if (intervalYears !== '' && intervalMonths !== '') {
				return `(${intervalYears} ${intervalMonths})`;
			}
			return ``;
		};

		return `${formattedStart} - ${formattedEndDate()} ${yearsAndMonths()}`;
	};
</script>

<div class="mb-4 print:mb-1 print:break-after-avoid">
	<div
		class="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline print:flex-row print:items-baseline"
	>
		<h3
			class="text-xl font-bold tracking-tight text-foreground sm:text-2xl print:text-[11.5pt] print:text-black"
		>
			{position}
		</h3>
		<span
			class="text-base font-semibold text-primary sm:shrink-0 sm:whitespace-nowrap print:text-[10pt] print:text-black"
		>
			{company}
		</span>
	</div>

	<p
		class="mt-0.5 font-mono text-xs font-medium text-muted-foreground print:text-[8pt] print:text-[#374151]"
	>
		{formatDates(startDate, endDate === null ? '' : endDate)}
	</p>
</div>
