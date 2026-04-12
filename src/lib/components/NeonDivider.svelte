<script lang="ts">
	let { label }: { label?: string } = $props();
</script>

<div class="relative my-16 flex items-center gap-6">
	<div class="neon-divider h-px flex-1 rounded-full opacity-80"></div>
	{#if label}
		<span class="font-mono text-xs tracking-[0.35em] text-text-muted uppercase">
			{label}
		</span>
		<div class="neon-divider h-px flex-1 rounded-full opacity-80"></div>
	{/if}
</div>
