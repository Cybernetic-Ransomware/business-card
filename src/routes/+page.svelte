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
			'Tworzę API w FastAPI i Django. W Labo Print łączę Odoo z systemami produkcyjnymi, od obsługi zamówień po przygotowanie plików do druku.',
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
			description: 'Rozwijam moduły Odoo dla sprzedaży, produkcji i logistyki oraz mikroserwisy FastAPI. Integruję ERP z Esko Automation Engine, przygotowuję raporty kosztów produkcji i automatyzuję walidację danych. Utrzymuję testy i procesy CI/CD.'
		},
		{
			title: 'Junior Software Developer',
			period: '2024 — 2025',
			organization: 'GPD Agency & Film Studio',
			description: 'Łączyłem Jira, ftrack i Brandfolder z narzędziami zespołów CGI. Wdrożyłem Helix Core dla zespołu Unreal Engine. Trenowałem i udostępniałem przez API modele wizyjno-językowe do pracy z tekstem i obrazem.'
		},
		{
			title: 'Backend Development Mentee',
			period: '2023 — obecnie',
			organization: 'Devs-Mentoring',
			description: 'Pod opieką starszego programisty rozwijam umiejętności projektowania API, testowania i wdrażania aplikacji. Decyzje architektoniczne dokumentuję w ADR.'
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

	const projects = [
		{
			title: 'Travel Planner',
			description: 'Planer układa trasę z miejsc zapisanych w Mapach Google. Uwzględnia czas przejazdu, długość wizyt i preferowane godziny. Kolejność przystanków poprawia algorytm 2-opt.',
			stack: ['FastAPI', 'MongoDB', 'Google Routes'],
			status: 'Devs-Mentoring',
			href: 'https://github.com/Cybernetic-Ransomware/travel_LLM_planner'
		},
		{
			title: 'WFRP Combat Loop',
			description: 'Silnik walki odtwarza stan rozgrywki z dziennika zdarzeń w PostgreSQL. Gracze widzą zmiany przez WebSocket, a prowadzący może cofnąć ostatnią akcję.',
			stack: ['FastAPI', 'Event Sourcing', 'WebSocket'],
			status: 'Projekt własny · kod prywatny'
		},
		{
			title: 'bootlegBase',
			description: 'Katalog rozróżnia koncert, nagranie i źródło nagrania. Udostępnia wyszukiwanie pełnotekstowe, moderację zgłoszeń i historię zmian przez API Django Ninja.',
			stack: ['Django Ninja', 'PostgreSQL', 'SvelteKit'],
			status: 'Projekt własny · kod prywatny'
		},
		{
			title: 'Animals Healthcare Application',
			description: 'Opiekunowie śledzą historię leczenia wielu zwierząt i wybierają, które dane udostępnić innym. Celery obsługuje przypomnienia, a CouchDB przechowuje dokumentację medyczną.',
			stack: ['Django', 'Celery', 'CouchDB'],
			status: 'Devs-Mentoring',
			href: 'https://github.com/Cybernetic-Ransomware/Animals_Healthcare_Application'
		},
		{
			title: 'Layered Paper Orchestrator',
			description: 'Aplikacja dzieli obraz na warstwy papierowej dioramy i generuje podgląd paralaksy. Kolejka w SQLite pozwala porównać warianty i ponawiać zadania ComfyUI.',
			stack: ['FastAPI', 'SQLite', 'ComfyUI'],
			status: 'Projekt własny · kod prywatny'
		},
		{
			title: 'Be Part of the Event',
			description: 'Backend do rozliczania wspólnych wydatków. Brama API łączy usługi odczytu paragonów, zapisu transakcji i raportowania. Auth0 odpowiada za uwierzytelnianie.',
			stack: ['FastAPI', 'TimescaleDB', 'OCR'],
			status: 'Devs-Mentoring',
			href: 'https://github.com/Cybernetic-Ransomware/bpoe-api-gateway'
		}
	];

	const techStack = [
		{
			title: 'Python, FastAPI i Django',
			category: 'Backend',
			description: 'Projektuję API, rozszerzam Odoo i integruję usługi przez HTTP.',
			highlight: 'W Labo Print łączę procesy sprzedaży, produkcji i logistyki.'
		},
		{
			title: 'PostgreSQL i SQL',
			category: 'Dane',
			description: 'Tworzę raporty kosztów produkcji i analizuję wydajność zapytań.',
			highlight: 'W projektach korzystam też z MongoDB, CouchDB i Redis.'
		},
		{
			title: 'pytest i Playwright',
			category: 'Testy',
			description: 'Testuję reguły biznesowe, integracje i ścieżki użytkowników.',
			highlight: 'Automatyzuję kontrole w GitHub Actions i Bitbucket Pipelines.'
		},
		{
			title: 'Docker, Linux i AWS',
			category: 'Wdrożenia',
			description: 'Przygotowuję środowiska aplikacji i usług w Docker Compose.',
			highlight: 'W ramach AHC testuję wdrożenia GitOps z Kubernetes, Argo CD i Terraform.'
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
		content="Python Backend Developer z Poznania. Tworzę API w FastAPI i Django, rozwijam Odoo i integruję systemy produkcyjne. Projekty, doświadczenie i kontakt."
	/>
	<meta property="og:title" content="Aleksander Marszałkiewicz · Python Backend Developer" />
	<meta
		property="og:description"
		content="Python Backend Developer z Poznania. Tworzę API w FastAPI i Django, rozwijam Odoo i integruję systemy produkcyjne. Projekty, doświadczenie i kontakt."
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
			<SectionHeader
				eyebrow="portfolio"
				title="Wybrane projekty"
				description="Trzy projekty własne i trzy rozwijane w ramach Devs-Mentoring. Przy projektach publicznych znajdziesz link do kodu."
			/>
			<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{#each projects as project}
					<ProjectCard {...project} />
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
			<SectionHeader
				eyebrow="technologie"
				title="Jak pracuję"
				description="Od modelu danych i interfejsu API po testy i wdrożenie."
			/>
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
				description="Chcesz porozmawiać o pracy w zespole backendowym lub integracji systemów? Napisz do mnie."
			/>
			<ContactPanel {...contact} />
		</section>

		<footer class="mt-20 flex flex-col items-center gap-2 text-xs text-text-muted/80">
			<p>© {new Date().getFullYear()} Aleksander Marszałkiewicz. All rights reserved.</p>
			<p>Made with SvelteKit · Neon Cyberpunk Edition</p>
		</footer>
	</main>
</div>
