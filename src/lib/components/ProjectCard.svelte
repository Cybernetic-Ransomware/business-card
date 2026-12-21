<script lang="ts">
	import { fade } from 'svelte/transition';

	let {
		title,
		description,
		stack,
		status,
		href
	}: {
		title: string;
		description: string;
		stack: string[];
		status?: string;
		href?: string;
	} = $props();
</script>

<article
	class="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-hyper/40 hover:bg-white/10"
	transition:fade
>
	<div
		class="absolute inset-0 bg-[linear-gradient(135deg,_rgba(0,255,159,0.08),_rgba(26,140,255,0.05)_45%,_rgba(138,43,255,0.08)_80%)] opacity-80 transition duration-500 group-hover:opacity-100"
	></div>
	<div
		class="absolute -inset-32 rotate-12 bg-[radial-gradient(circle,_rgba(26,140,255,0.18),_transparent_60%)] opacity-0 transition duration-500 group-hover:opacity-100"
	></div>

	<div class="relative z-10 flex grow flex-col gap-4 p-6">
		{#if status}
			<p class="font-mono text-xs tracking-[0.16em] text-emerald uppercase">{status}</p>
		{/if}
		<h3 class="text-2xl leading-tight font-semibold text-white">{title}</h3>
		<p class="grow text-[0.95rem] leading-relaxed text-text-primary/90">{description}</p>
		<ul class="flex flex-wrap gap-2">
			{#each stack as item}
				<li class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-text-primary">
					{item}
				</li>
			{/each}
		</ul>
		{#if href}
			<a
				{href}
				aria-label={`Kod na GitHubie – ${title}`}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex w-fit items-center gap-2 text-sm font-medium text-emerald transition hover:gap-3"
			>
				Kod na GitHubie
				<span aria-hidden="true">↗</span>
			</a>
		{:else}
			<span class="text-sm text-text-muted">Kod prywatny</span>
		{/if}
	</div>
</article>
