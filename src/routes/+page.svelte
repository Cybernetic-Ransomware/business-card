<script lang="ts">
	import { onMount } from 'svelte';
	import {
		ActivityFeed,
		ContactPanel,
		HeroPanel,
		NeonDivider,
		ProjectCard,
		SectionHeader,
		TechCard,
		TimelineItem
	} from '$lib';
	import type { Cta } from '$lib/components/HeroPanel.svelte';
	import { projects, techStack } from '$lib/portfolio';

	const navItems = [
		{ label: 'Projekty', href: '#projects' },
		{ label: 'Doświadczenie', href: '#experience' },
		{ label: 'Technologie', href: '#tech' },
		{ label: 'GitHub', href: '#pulse' }
	];

	type HeroSection = {
		name: string;
		role: string;
		tagline: string;
		ctas: Cta[];
	};

	const hero = {
		name: 'Aleksander Marszałkiewicz',
		role: 'Python Backend Developer',
		tagline:
			'W Labo Print rozwijam moduły Odoo i mikroserwisy w FastAPI. Automatyzuję przygotowanie plików do druku i tworzę raporty, które pokazują, ile kosztuje realizacja zamówienia.',
		ctas: [
			{ label: 'Zobacz projekty', href: '#projects' },
			{
				label: 'LinkedIn',
				href: 'https://www.linkedin.com/in/aleksander-marsza%C5%82kiewicz/',
				variant: 'ghost'
			},
			{
				label: 'CV (PDF, EN)',
				href: '/cv/Aleksander_Marszalkiewicz_CV.pdf',
				variant: 'ghost',
				target: '_blank',
				rel: 'noopener noreferrer'
			},
			{
				label: 'Kontakt',
				href: 'mailto:aleksander.marszalkiewicz@protonmail.com',
				variant: 'ghost'
			}
		]
	} satisfies HeroSection;

	const experience = [
		{
			title: 'Software Developer',
			period: '2026 — obecnie',
			organization: 'Labo Print S.A.',
			description: 'Rozwijam moduły sprzedaży, produkcji i logistyki w Odoo. Pracuję nad planowaniem produkcji, obsługą wysyłek i kalkulacją kosztów. Utrzymuję mikroserwisy w FastAPI i uczestniczę w przygotowaniach do migracji z Odoo 16 do 19.'
		},
		{
			title: 'Junior Software Developer',
			period: '2024 — 2025',
			organization: 'GPD Agency & Film Studio',
			description: 'Pisałem w Pythonie narzędzia dla zespołów zajmujących się animacją i postprodukcją. Automatyzowałem przepływ danych między aplikacjami, monitorowałem usługi i wdrażałem modele do analizy obrazów.'
		},
		{
			title: 'Backend Development Mentee',
			period: '2023 — obecnie',
			organization: 'Devs-Mentoring',
			description: 'Pod okiem mentora rozwijam aplikacje w Pythonie. W projektach Animals Healthcare Application, Travel Planner i Be Part of the Event porównuję różne podejścia do projektowania API. Zapisuję decyzje i ich uzasadnienie w dokumentach ADR.'
		},
		{
			title: 'ERP Administrator',
			period: '2023 — 2024',
			organization: 'CUW Chata Polska',
			description: 'Utrzymywałem hurtownie danych i raporty SQL. Rozwiązywałem problemy z synchronizacją ERP, WMS i CRM oraz uczestniczyłem w migracji ERP.'
		},
		{
			title: 'ERP Consultant',
			period: '2022',
			organization: 'Integris Systemy IT',
			description: 'Wspierałem wdrożenia Microsoft Dynamics 365 w działach produkcyjnych. Importowałem dane, testowałem zmiany i szkoliłem użytkowników.'
		},
		{
			title: 'Specjalista ds. projektów',
			period: '2017 — 2022',
			organization: 'PROMAG S.A.',
			description: 'Prowadziłem projekty budowy maszyn i automatyzacji transportu wewnętrznego, w tym systemu przewozu palet między halami produkcyjnymi.'
		}
	];

	const GITHUB_USERNAME = 'Cybernetic-Ransomware';
	const GITHUB_EVENTS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=30`;

	type GithubEvent = {
		id: string;
		type: string;
		created_at: string;
		repo?: { name?: string };
		payload?: Record<string, any>;
	};

	type ActivityItem = {
		id?: string;
		repo: string;
		action: string;
		description?: string;
		href?: string;
		created_at?: string;
		branch?: string;
		kind?: string;
		count?: number;
	};

	function mapGithubEvent(event: GithubEvent) {
		const repo = event.repo?.name ?? GITHUB_USERNAME;
		const createdAt = event.created_at;
		const payload = event.payload ?? {};
		const branch =
			typeof payload.ref === 'string' ? payload.ref.split('/').filter(Boolean).pop() : undefined;

		let action = event.type.replace(/Event$/, '');
		let description = '';
		let href: string | undefined;

		switch (event.type) {
			case 'PushEvent': {
				const commits = Array.isArray(payload.commits) ? payload.commits : [];
				const payloadCount = typeof payload.size === 'number' ? payload.size : undefined;
				const commitCount = payloadCount ?? commits.length ?? 0;
				const latestCommit = commits.at(-1);
				action =
					commitCount > 0
						? `Pushed ${commitCount} commit${commitCount === 1 ? '' : 's'}`
						: 'Pushed changes';
				description =
					latestCommit?.message ??
					(branch ? `Aktualizacja gałęzi ${branch}` : 'Aktualizacja zmian');
				href = latestCommit?.sha
					? `https://github.com/${repo}/commit/${latestCommit.sha}`
					: `https://github.com/${repo}`;
				// Carry branch/kind/count for later aggregation.
				return {
					id: event.id,
					repo,
					action,
					description,
					href,
					created_at: createdAt,
					branch,
					kind: event.type,
					count: Math.max(commitCount, 1)
				};
			}
			case 'PullRequestEvent': {
				const pr = payload.pull_request ?? {};
				const prAction = payload.action ?? 'updated';
				action = `${prAction} PR #${pr.number ?? ''}`.trim();
				description = pr.title ?? '';
				href = pr.html_url ?? `https://github.com/${repo}/pulls`;
				break;
			}
			case 'PullRequestReviewEvent': {
				const pr = payload.pull_request ?? {};
				action = `Reviewed PR #${pr.number ?? ''}`.trim();
				description = pr.title ?? '';
				href = pr.html_url ?? `https://github.com/${repo}/pulls`;
				break;
			}
			case 'IssuesEvent': {
				const issue = payload.issue ?? {};
				const issueAction = payload.action ?? 'updated';
				action = `${issueAction} issue #${issue.number ?? ''}`.trim();
				description = issue.title ?? '';
				href = issue.html_url ?? `https://github.com/${repo}/issues`;
				break;
			}
			case 'ReleaseEvent': {
				const release = payload.release ?? {};
				action = `Published release ${release.tag_name ?? ''}`.trim();
				description = release.name ?? release.body ?? '';
				href = release.html_url ?? `https://github.com/${repo}/releases`;
				break;
			}
			case 'CreateEvent': {
				action = `Created ${payload.ref_type ?? 'ref'}`;
				description = payload.description ?? '';
				href = `https://github.com/${repo}`;
				break;
			}
			default: {
				description = payload.action ?? '';
				href = `https://github.com/${repo}`;
			}
		}

		return {
			id: event.id,
			repo,
			action,
			description,
			href,
			created_at: createdAt,
			branch,
			kind: event.type,
			count: 1
		};
	}

	function dayKey(iso?: string) {
		if (!iso) return 'unknown';
		const ts = Date.parse(iso);
		if (Number.isNaN(ts)) return 'unknown';
		return new Date(ts).toISOString().slice(0, 10);
	}

	function aggregateActivity(items: ActivityItem[]) {
		const buckets = new Map<string, ActivityItem>();

		for (const item of items) {
			const day = dayKey(item.created_at);
			const branch = item.branch ?? '';
			const kind = item.kind ?? '';

			// Aggregate push events by repo + branch + day to avoid many near-identical rows.
			if (kind === 'PushEvent') {
				const key = `${item.repo}|${branch}|${day}|push`;
				const existing = buckets.get(key);

				if (!existing) {
					buckets.set(key, { ...item });
				} else {
					existing.count = (existing.count ?? 1) + (item.count ?? 1);
					// Keep newest created_at (list is already newest-first).
				}
				continue;
			}

			// Default: de-dupe identical repo/action/description per day.
			const defaultKey = `${item.repo}|${item.action}|${item.description ?? ''}|${day}`;
			if (!buckets.has(defaultKey)) {
				buckets.set(defaultKey, { ...item });
			}
		}

		const aggregated = Array.from(buckets.values()).sort((a, b) => {
			const aDate = a.created_at ? Date.parse(a.created_at) : 0;
			const bDate = b.created_at ? Date.parse(b.created_at) : 0;
			return bDate - aDate;
		});

		return aggregated.map((item) => {
			if (item.kind === 'PushEvent' && (item.count ?? 1) > 1) {
				return {
					...item,
					action: `${item.action} (${item.count})`,
					description: item.description
				};
			}
			return item;
		});
	}

	let activityItems = $state<ActivityItem[]>([]);
	let loading = $state(true);
	let activityFetchError = $state(false);

	onMount(async () => {
		try {
			const res = await fetch(GITHUB_EVENTS_URL, {
				headers: {
					Accept: 'application/vnd.github+json'
				},
				cache: 'no-store'
			});

			if (!res.ok) {
				throw new Error(`GitHub responded with ${res.status}`);
			}

			const events = (await res.json()) as GithubEvent[];
			const mapped = events.map(mapGithubEvent).slice(0, 30);
			const aggregated = aggregateActivity(mapped);
			activityItems = aggregated.slice(0, 10);
		} catch (error) {
			console.error('Failed to fetch GitHub activity', error);
			activityFetchError = true;
		} finally {
			loading = false;
		}
	});

	const contact = {
		email: 'aleksander.marszalkiewicz@protonmail.com',
		timezone: 'Europe/Warsaw · GMT+1/+2 · CET/CEST',
		socials: [
			{ label: 'GitHub', href: 'https://github.com/Cybernetic-Ransomware' },
			{
				label: 'LinkedIn',
				href: 'https://www.linkedin.com/in/aleksander-marsza%C5%82kiewicz/'
			},
			{
				label: 'Discord',
				href: 'https://discord.com/users/422570242275934219'
			},
			{ label: 'Email alternatywny', href: 'mailto:aleksander.marszalkiewicz.pp@gmail.com' }
		]
	};
</script>

<svelte:head>
	<title>Aleksander Marszałkiewicz · Python Backend Developer</title>
	<meta
		name="description"
		content="Python Backend Developer z Poznania. W Labo Print rozwijam Odoo i mikroserwisy w FastAPI. Zobacz moje projekty, doświadczenie i CV."
	/>
	<meta property="og:title" content="Aleksander Marszałkiewicz · Python Backend Developer" />
	<meta
		property="og:description"
		content="Python Backend Developer z Poznania. W Labo Print rozwijam Odoo i mikroserwisy w FastAPI. Zobacz moje projekty, doświadczenie i CV."
	/>
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary" />
</svelte:head>

<div class="relative min-h-screen">
	<div class="pointer-events-none fixed inset-0 -z-10 opacity-60 blur-3xl">
		<div
			class="absolute top-0 left-0 h-96 w-96 bg-[radial-gradient(circle,_rgba(0,255,159,0.25),_transparent_60%)]"
		></div>
		<div
			class="absolute top-32 right-0 h-[28rem] w-[28rem] bg-[radial-gradient(circle,_rgba(138,43,255,0.18),_transparent_60%)]"
		></div>
		<div
			class="absolute bottom-0 left-1/3 h-80 w-80 bg-[radial-gradient(circle,_rgba(26,140,255,0.2),_transparent_60%)]"
		></div>
	</div>

	<header class="sticky top-0 z-20 border-b border-white/5 bg-surface/80 backdrop-blur-xl">
		<div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
			<a href="#hero" class="font-mono text-xs tracking-[0.35em] text-emerald/80 uppercase">
				AM / Python
			</a>
			<nav
				class="hidden items-center gap-5 text-xs tracking-[0.3em] text-text-muted uppercase lg:flex"
			>
				{#each navItems as item}
					<a class="transition hover:text-white" href={item.href}>{item.label}</a>
				{/each}
			</nav>
			<a
				class="rounded-full border border-emerald/40 px-4 py-2 text-xs tracking-[0.3em] text-emerald uppercase transition hover:-translate-y-0.5 hover:bg-white/10"
				href="#contact"
			>
				Kontakt
			</a>
		</div>
	</header>

	<main class="mx-auto max-w-6xl px-6 pt-12 pb-24 md:pt-16">
		<section id="hero" class="scroll-mt-24">
			<HeroPanel {...hero} />
		</section>

		<NeonDivider label="neon signal" />

		<section id="projects" class="scroll-mt-24">
			<SectionHeader eyebrow="portfolio" title="Projekty" />
			<div class="flex flex-wrap gap-6">
				{#each projects as project (project.title)}
					<div class="w-full min-w-0 md:flex-[1_1_45%] lg:flex-[1_1_30%]">
						<ProjectCard {...project} />
					</div>
				{/each}
			</div>
		</section>

		<NeonDivider />

		<section id="experience" class="scroll-mt-24">
			<SectionHeader
				eyebrow="kariera"
				title="Doświadczenie zawodowe"
				description="Od automatyzacji transportu i wdrożeń ERP po tworzenie oprogramowania w Pythonie."
			/>
			<div class="space-y-8 border-l border-white/5 pl-8">
				{#each experience as item}
					<TimelineItem {...item} />
				{/each}
			</div>
		</section>

		<NeonDivider />

		<section id="tech" class="scroll-mt-24">
			<SectionHeader eyebrow="warsztat" title="Technologie w praktyce" />
			<div class="grid gap-6 md:grid-cols-2">
				{#each techStack as tech}
					<TechCard {...tech} />
				{/each}
			</div>
		</section>

		<NeonDivider />

		<section id="pulse" class="scroll-mt-24">
			<SectionHeader
				eyebrow="GitHub"
				title="Aktywność publiczna"
				description="Ostatnie zmiany w publicznych repozytoriach."
			/>
			{#if loading}
				<p role="status">Pobieram aktywność z GitHuba…</p>
			{:else if activityItems.length}
				<ActivityFeed items={activityItems} initialVisible={5} maxItems={10} />
			{:else}
				<p>{activityFetchError ? 'Nie udało się pobrać aktywności.' : 'Brak ostatnich zdarzeń publicznych.'}</p>
			{/if}
			<a class="mt-6 inline-block text-emerald" href="https://github.com/Cybernetic-Ransomware">Profil na GitHubie ↗</a>
		</section>

		<NeonDivider />

		<section id="contact" class="scroll-mt-24">
			<SectionHeader
				eyebrow="Poznań · Polska"
				title="Kontakt"
				description="Masz pytanie o projekt lub ofertę pracy? Napisz do mnie."
			/>
			<ContactPanel {...contact} />
		</section>

		<footer class="mt-20 flex flex-col items-center gap-2 text-xs text-text-muted/80">
			<p>© {new Date().getFullYear()} Aleksander Marszałkiewicz. All rights reserved.</p>
			<p>Made with SvelteKit · Neon Cyberpunk Edition</p>
		</footer>
	</main>
</div>
