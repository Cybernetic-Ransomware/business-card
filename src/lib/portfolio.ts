export const projects = [
	{
		title: 'Layered Paper Orchestrator',
		status: 'Projekt własny',
		description:
			'Zanim wytnę papierową dioramę, mogę porównać, jak będzie wyglądać z czterema, sześcioma lub ośmioma warstwami. Aplikacja w FastAPI zleca ComfyUI utworzenie mapy głębi, dzieli obraz na warstwy i generuje ruchomy podgląd każdego wariantu.',
		stack: ['FastAPI', 'ComfyUI', 'Depth Anything V2', 'SQLite']
	},
	{
		title: 'Print Dimension Calculation Engine',
		status: 'Labo Print',
		description:
			'Po naciągnięciu na ramę każda tkanina rozciąga się inaczej. Kalkulator wylicza wymiary wydruku na podstawie właściwości materiału, kierunku włókien i profilu ramy. Może przeliczyć wiele pozycji z jednego arkusza Excela.',
		stack: ['Python', 'FastAPI', 'MongoDB']
	},
	{
		title: 'Travel Planner',
		status: 'Devs-Mentoring',
		description:
			'Planer zamienia listę miejsc z Map Google w trasę zwiedzania. Bierze pod uwagę czas przejazdu, długość wizyt i godziny, w których chcę odwiedzić dane miejsce. Algorytm 2-opt sprawdza, czy zmiana kolejności przystanków skróci podróż.',
		stack: ['FastAPI', 'MongoDB', 'Google Routes'],
		href: 'https://github.com/Cybernetic-Ransomware/travel_LLM_planner'
	},
	{
		title: 'bootlegBase',
		status: 'Projekt własny',
		description:
			'Jeden koncert może mieć kilka nagrań, a każde z nich własną historię kopiowania i konwersji. Katalog pozwala je porównać, wyszukiwać po opisie i zgłaszać poprawki. Moderatorzy mają wgląd w historię zmian.',
		stack: ['Django Ninja', 'PostgreSQL', 'Astro', 'SvelteKit']
	},
	{
		title: 'WFRP Combat Loop',
		status: 'Projekt własny',
		description:
			'Prowadzący sesję RPG może prześledzić przebieg walki i cofnąć ostatnią akcję. Silnik odtwarza stan starcia z dziennika zdarzeń w PostgreSQL. Gracze widzą zmiany kolejności tur i czasu działania efektów dzięki połączeniu WebSocket.',
		stack: ['FastAPI', 'Event Sourcing', 'WebSocket']
	},
	{
		title: 'Animals Healthcare Application',
		status: 'Devs-Mentoring',
		description:
			'Opiekunowie kilku zwierząt mogą prowadzić historię leczenia, śledzić zmiany wagi i udostępniać wybrane dane innym osobom. Celery wysyła przypomnienia o wizytach i szczepieniach, a CouchDB przechowuje załączniki.',
		stack: ['Django', 'Celery', 'CouchDB'],
		href: 'https://github.com/Cybernetic-Ransomware/Animals_Healthcare_Application'
	},
	{
		title: 'Be Part of the Event',
		status: 'Devs-Mentoring',
		description:
			'Aplikacja pomaga dzielić wydatki po wspólnym wyjściu. Osobne usługi odczytują pozycje z paragonów za pomocą OCR, zapisują wydatki i generują zestawienia. Łączy je brama API napisana w FastAPI.',
		stack: ['FastAPI', 'TimescaleDB', 'Auth0'],
		href: 'https://github.com/Cybernetic-Ransomware/bpoe-api-gateway'
	},
	{
		title: 'ComfyUI Custom Workflows',
		status: 'Projekt własny',
		description:
			'Tworzę i dostosowuję schematy generowania i edycji obrazów w ComfyUI. Korzystam z konturów i map głębi, żeby zachować kompozycję obrazu przy zmianie stylu, wymianie tła lub uzupełnianiu fragmentów.',
		stack: ['FLUX', 'SDXL', 'LoRA']
	},
	{
		title: 'Alt-Ani CLI',
		status: 'Projekt własny',
		description:
			'Klient dla Windows pozwala wyszukać serię, wybrać odcinek i wznowić oglądanie z poziomu terminala. Logikę obsługi treści oddzieliłem od interfejsu konsolowego, a odtwarzanie przekazałem do mpv.',
		stack: ['Python', 'Rich', 'mpv'],
		href: 'https://github.com/Cybernetic-Ransomware/alt-ani-cli-win-shinden'
	},
	{
		title: 'By Degrees',
		status: 'Projekt własny',
		description:
			'Gra narracyjna o trzech rówieśnikach, których losy śledzimy w latach 2012, 2026 i 2038. Silnik w TypeScript oddziela reguły wyborów od tekstu scen. Mogę dzięki temu testować, jak wcześniejsze decyzje wpływają na dalszy przebieg historii.',
		stack: ['TypeScript', 'Svelte', 'Astro', 'Vitest']
	},
	{
		title: 'Stanica',
		status: 'Projekt zespołowy',
		description:
			'Współtworzę przygodówkę 2D typu point-and-click w Godot. Gracz bada otoczenie, zbiera przedmioty i łączy je w ekwipunku. Testy rozgrywki uruchamiają się w GitHub Actions bez otwierania okna gry.',
		stack: ['Godot', 'GDScript', 'GUT']
	}
];

export const techStack = [
	{
		category: 'Labo Print',
		title: 'Obsługa zleceń w drukarni',
		description:
			'Łączę Odoo z Esko Automation Engine. Dzięki temu dane z zamówienia trafiają do systemu, który przygotowuje pliki do druku. Rozwijam też mikroserwisy w FastAPI i sprawdzam poprawność danych przed przekazaniem zlecenia do produkcji.',
		highlight: 'Python · Odoo · FastAPI · XML'
	},
	{
		category: 'Labo Print',
		title: 'Koszty produkcji i wydajność',
		description:
			'W raportach łączę dane o materiałach i operacjach z wielu zleceń produkcyjnych. Kiedy obliczenia trwają zbyt długo, sprawdzam, ile zapytań wykonuje Odoo i które dane pobiera wielokrotnie. Wyniki porównuję z raportem sprzed zmian.',
		highlight: 'PostgreSQL · SQL · Odoo ORM · XLSX'
	},
	{
		category: 'GPD Agency & Film Studio',
		title: 'Narzędzia dla zespołów CGI',
		description:
			'Tworzyłem integracje między systemami Jira, ftrack i Brandfolder a narzędziami do produkcji filmowej. Zadania w tle obsługiwałem w Celery. Wdrożyłem też Helix Core dla zespołu pracującego w Unreal Engine.',
		highlight: 'Python · Celery · Grafana · Prometheus'
	},
	{
		category: 'GPD i projekty własne',
		title: 'Analiza i generowanie obrazów',
		description:
			'W GPD dostrajałem modele wizyjno-językowe i udostępniałem je przez API. We własnych projektach wykorzystuję ComfyUI do edycji obrazów i szacowania głębi na potrzeby papierowych dioram.',
		highlight: 'PyTorch · Hugging Face · ComfyUI'
	},
	{
		category: 'Projekt własny i mentoring',
		title: 'Aplikacje w Django',
		description:
			'W moim katalogu nagrań bootlegBase za API odpowiada Django Ninja, a za wyszukiwanie pełnotekstowe PostgreSQL. Podczas mentoringu użyłem Django w Animals Healthcare Application, gdzie właściciel zwierzęcia decyduje, które dane widzą inni opiekunowie.',
		highlight: 'Django · Django Ninja · PostgreSQL · CouchDB'
	},
	{
		category: 'Praca i projekty własne',
		title: 'Testy i wdrożenia',
		description:
			'W Labo Print piszę testy reguł sprzedaży i produkcji oraz utrzymuję procesy CI/CD w Bitbucket Pipelines. W bootlegBase sprawdzam backend za pomocą pytest, a w Playwright testuję działanie aplikacji w przeglądarce.',
		highlight: 'pytest · Playwright · Bitbucket Pipelines · GitHub Actions'
	}
];
