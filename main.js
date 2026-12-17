/* ============================================================
   Portfólio — João Pedro Ribeiro
   Interações: i18n (PT/EN), cards expansíveis, reveal on scroll,
   menu mobile, ano dinâmico.
   ============================================================ */

(() => {
    'use strict';

    /* ---------- Traduções ---------- */
    const translations = {
        pt: {
            'meta.title':           'João Pedro Ribeiro — AI Engineer & MLOps',
            'meta.description':     'Portfólio de João Pedro Ribeiro — AI Engineer & MLOps com experiência em Python, LangChain, OpenAI, AWS BedRock, dados e infraestrutura.',
            'nav.about':            'Sobre',
            'nav.experience':       'Experiência',
            'nav.projects':         'Projetos',
            'nav.process':          'Processo',
            'nav.skills':           'Skills',
            'nav.education':        'Educação',
            'nav.beyond':           'Além do código',
            'nav.contact':          'Contato',
            'hero.greeting':        'Olá, eu sou',
            'hero.title':           'AI Engineer <span class="amp">&amp;</span> MLOps',
            'hero.summary':         'Desenvolvo soluções de IA com Python, LLMs e LangChain — do protótipo ao deploy em infraestrutura containerizada. Combinando dados, engenharia e DevOps para colocar modelos em produção com confiabilidade.',
            'hero.ctaContact':      'Entrar em contato',
            'hero.ctaProjects':     'Ver projetos',
            'about.title':          'Sobre',
            'about.p1':             'Comecei como estagiário de infraestrutura e hoje trabalho no encontro entre <strong>dados</strong>, <strong>inteligência artificial</strong> e <strong>engenharia de produção</strong>. Minha trajetória foi uma transição natural: de formatar máquinas e configurar servidores, para integrar LLMs em sistemas reais.',
            'about.p2':             'Atualmente, foco em construir agentes de IA com LangChain/LangGraph, integrando modelos da OpenAI e AWS BedRock a fluxos internos. Cuido do ciclo completo: levantando requisitos, prototipando, avaliando e fazendo deploy em ambientes containerizados.',
            'about.p3':             'Estou em transição ativa para a área de Dados &amp; IA — curso pós-graduação em Data Science e aplico o que aprendo em projetos autônomos.',
            'experience.title':     'Experiência',
            'experience.e1.period': 'Maio 2025 — Atual',
            'experience.e1.role':   'Engenheiro de IA / Freelance',
            'experience.e1.company':'Projetos Autônomos — Limeira (Remoto)',
            'experience.e1.b1':     'Desenvolvimento de agente de IA para atendimento ao cliente e envio automatizado de orçamentos.',
            'experience.e1.b2':     'Integração com APIs externas (WhatsApp, CRM) e bancos de dados PostgreSQL.',
            'experience.e1.b3':     'Implementação de fluxos com LangChain, LangGraph e LLMs da OpenAI.',
            'experience.e1.b4':     'Containerização das aplicações com Docker e deploy em ambiente cloud.',
            'experience.e2.period': 'Jan 2024 — Jun 2026',
            'experience.e2.role':   'Analista de Infraestrutura',
            'experience.e2.company':'VR Software — Limeira, SP (Presencial)',
            'experience.e2.b1':     'Gerenciamento de acessos, ativos e monitoramento de servidores.',
            'experience.e2.b2':     'Desenvolvimento e integração de sistemas internos para automação de fluxos.',
            'experience.e2.b3':     'Suporte técnico e onboarding de novos colaboradores.',
            'experience.e3.period': 'Set 2022 — Dez 2023',
            'experience.e3.role':   'Estagiário de Infraestrutura',
            'experience.e3.company':'VR Software — Limeira, SP (Presencial)',
            'experience.e3.b1':     'Formatação, manutenção de hardware e suporte helpdesk.',
            'experience.e3.b2':     'Onboarding técnico de novos colaboradores.',
            'projects.title':       'Projetos',
            'projects.lead':        'Cases de IA e dados onde aplico LangChain, LLMs e Python para resolver problemas reais.',
            'projects.p1.tag':      'IA Agente',
            'projects.p1.title':    'Agente de atendimento com IA',
            'projects.p1.body':     'Agente conversacional que automatiza o primeiro atendimento ao cliente, entende contexto, consulta o banco de produtos e dispara o envio de orçamentos personalizados. Construído com LangChain, LangGraph e LLMs da OpenAI, integrado a APIs de mensagem e CRM.',
            'projects.p2.tag':      'LLM &amp; Cloud',
            'projects.p2.title':    'Integração com AWS BedRock',
            'projects.p2.body':     'Pipeline que consome modelos foundation da AWS BedRock para tarefas de classificação e sumarização. Avaliação comparativa entre modelos, tuning de prompts e observabilidade básica do comportamento do agente.',
            'projects.p3.tag':      'Dados',
            'projects.p3.title':    'Análise &amp; automação de dados',
            'projects.p3.body':     'Scripts e notebooks para exploração de dados, limpeza e geração de relatórios automatizados. Stack Python com Pandas, integração a PostgreSQL e visualização para apoio à decisão.',
            'projects.p4.tag':      'DevOps',
            'projects.p4.title':    'Infraestrutura containerizada',
            'projects.p4.body':     'Dockerização de serviços internos, orquestração com Kubernetes e experimentação com Red Hat OpenShift. Foco em reprodutibilidade de ambiente e deploy consistente entre dev e prod.',
            'process.title':        'Como eu trabalho',
            'process.lead':         'Um ciclo enxuto para tirar uma ideia de IA do papel e colocá-la em produção.',
            'process.s1.title':     'Entender o problema',
            'process.s1.desc':      'Conversa com o solicitante, mapeamento do fluxo atual e dos dados disponíveis.',
            'process.s2.title':     'Explorar os dados',
            'process.s2.desc':      'Análise exploratória, limpeza e definição dos limites do que o modelo precisa saber.',
            'process.s3.title':     'Prototipar o agente',
            'process.s3.desc':      'Construção do fluxo com LangChain/LangGraph, escolha do LLM e tuning de prompts.',
            'process.s4.title':     'Avaliar &amp; medir',
            'process.s4.desc':      'Testes manuais, observabilidade com LangSmith e ajustes a partir de feedback real.',
            'process.s5.title':     'Deploy com DevOps',
            'process.s5.desc':      'Containerização, orquestração e monitoramento — entrega reprodutível e confiável.',
            'skills.title':         'Skills',
            'skills.lead':          'Três trilhas equilibradas: IA/ML, Dados &amp; Analytics e DevOps.',
            'skills.t1.title':      'IA &amp; Machine Learning',
            'skills.t2.title':      'Dados &amp; Analytics',
            'skills.t3.title':      'DevOps &amp; Infra',
            'skills.langTitle':     'Idiomas',
            'skills.lang1':         '— Nativo',
            'skills.lang2':         '— Intermediário',
            'skills.lang3':         '— Básico',
            'certs.title':          'Certificações',
            'certs.c1.name':        'AWS Certified AI Practitioner',
            'certs.c1.org':         'Amazon Web Services',
            'certs.c2.name':        'Generative AI and AI Agents with Amazon BedRock',
            'certs.c2.org':         'Amazon Web Services',
            'certs.c3.name':        'Cloud-Native Development with OpenShift and Kubernetes',
            'certs.c3.org':         'Red Hat',
            'certs.c4.name':        'Machine Learning with Python',
            'certs.c4.org':         'IBM',
            'certs.c5.name':        'Foundation: Introduction to Agent Observability &amp; Evaluations',
            'certs.c5.org':         'LangChain Academy',
            'certs.c6.name':        'Deep Learning with PyTorch',
            'certs.c6.org':         'IBM',
            'certs.c7.name':        'Deep Learning with Keras and TensorFlow',
            'certs.c7.org':         'IBM',
            'education.title':      'Educação',
            'education.b1.badge':   'Em andamento',
            'education.b1.degree':  'Pós-graduação em Data Science',
            'education.b1.school':  'Descomplica UniAméricas',
            'education.b1.period':  'Abril 2026 — Atualmente',
            'education.b2.degree':  'Tecnólogo em Análise e Desenvolvimento de Sistemas',
            'education.b2.school':  'UNIP — Universidade Paulista · Limeira, SP',
            'education.b2.period':  'Jan 2022 — Dez 2024',
            'beyond.title':         'Além do código',
            'beyond.p1':            'Fora da tela, gosto de trocar ideia sobre tecnologia em comunidades, ouvir podcasts de produto e ficção científica, e perder tempo calculando a melhor estratégia num jogo de tabuleiro. Acho que parte do que faz um bom engenheiro de IA é continuar curioso sobre o mundo fora dos dados.',
            'beyond.p2':            'Sou de Limeira, interior de São Paulo, e trabalho remoto há mais de um ano — aprendi a gostar do ritmo calmo e a transformar tempo de deslocamento em tempo de leitura e estudo.',
            'beyond.p3':            'Curiosidade rápida: já me vi explicando RAG pra um amigo que só queria saber por que o chatbot dele não respondia sobre o próprio produto.',
            'contact.title':        'Contato',
            'contact.lead':         'Tem um projeto de IA, uma ideia pra validar, ou quer trocar uma ideia sobre MLOps? Vamos conversar.',
            'contact.email':        'Email',
            'contact.cv':           'Baixar currículo (PDF)',
            'footer.tag':           'Construindo o futuro, um agente de IA por vez.',
        },
        en: {
            'meta.title':           'João Pedro Ribeiro — AI Engineer & MLOps',
            'meta.description':     'João Pedro Ribeiro\'s portfolio — AI Engineer & MLOps with experience in Python, LangChain, OpenAI, AWS BedRock, data and infrastructure.',
            'nav.about':            'About',
            'nav.experience':       'Experience',
            'nav.projects':         'Projects',
            'nav.process':          'Process',
            'nav.skills':           'Skills',
            'nav.education':        'Education',
            'nav.beyond':           'Beyond the code',
            'nav.contact':          'Contact',
            'hero.greeting':        'Hi, I\'m',
            'hero.title':           'AI Engineer <span class="amp">&amp;</span> MLOps',
            'hero.summary':         'I build AI solutions with Python, LLMs and LangChain — from prototype to deploy on containerized infrastructure. Combining data, engineering and DevOps to put models into production reliably.',
            'hero.ctaContact':      'Get in touch',
            'hero.ctaProjects':     'See projects',
            'about.title':          'About',
            'about.p1':             'I started as an infrastructure intern and now work at the intersection of <strong>data</strong>, <strong>artificial intelligence</strong> and <strong>production engineering</strong>. My journey was a natural transition: from formatting machines and configuring servers, to integrating LLMs into real systems.',
            'about.p2':             'Currently I focus on building AI agents with LangChain/LangGraph, integrating OpenAI and AWS BedRock models into internal workflows. I handle the full cycle: gathering requirements, prototyping, evaluating and deploying on containerized environments.',
            'about.p3':             'I\'m actively transitioning into Data &amp; AI — pursuing a postgraduate degree in Data Science and applying what I learn in autonomous projects.',
            'experience.title':     'Experience',
            'experience.e1.period': 'May 2025 — Present',
            'experience.e1.role':   'AI Engineer / Freelance',
            'experience.e1.company':'Autonomous Projects — Limeira (Remote)',
            'experience.e1.b1':     'Built an AI agent for customer service and automated quote sending.',
            'experience.e1.b2':     'Integrated with external APIs (WhatsApp, CRM) and PostgreSQL databases.',
            'experience.e1.b3':     'Implemented workflows with LangChain, LangGraph and OpenAI LLMs.',
            'experience.e1.b4':     'Containerized applications with Docker and deployed to cloud environments.',
            'experience.e2.period': 'Jan 2024 — Jun 2026',
            'experience.e2.role':   'Infrastructure Analyst',
            'experience.e2.company':'VR Software — Limeira, SP (On-site)',
            'experience.e2.b1':     'Managed access, assets and server monitoring.',
            'experience.e2.b2':     'Developed and integrated internal systems to automate workflows.',
            'experience.e2.b3':     'Technical support and onboarding for new team members.',
            'experience.e3.period': 'Sep 2022 — Dec 2023',
            'experience.e3.role':   'Infrastructure Intern',
            'experience.e3.company':'VR Software — Limeira, SP (On-site)',
            'experience.e3.b1':     'Hardware formatting, maintenance and helpdesk support.',
            'experience.e3.b2':     'Technical onboarding for new team members.',
            'projects.title':       'Projects',
            'projects.lead':        'AI and data case studies where I apply LangChain, LLMs and Python to solve real problems.',
            'projects.p1.tag':      'AI Agent',
            'projects.p1.title':    'AI customer service agent',
            'projects.p1.body':     'A conversational agent that automates first-touch customer service, understands context, queries the products database and triggers personalized quote sending. Built with LangChain, LangGraph and OpenAI LLMs, integrated with messaging and CRM APIs.',
            'projects.p2.tag':      'LLM &amp; Cloud',
            'projects.p2.title':    'AWS BedRock integration',
            'projects.p2.body':     'Pipeline that consumes foundation models from AWS BedRock for classification and summarization tasks. Comparative evaluation across models, prompt tuning and basic agent observability.',
            'projects.p3.tag':      'Data',
            'projects.p3.title':    'Data analysis &amp; automation',
            'projects.p3.body':     'Scripts and notebooks for data exploration, cleaning and automated report generation. Python stack with Pandas, PostgreSQL integration and visualization for decision support.',
            'projects.p4.tag':      'DevOps',
            'projects.p4.title':    'Containerized infrastructure',
            'projects.p4.body':     'Dockerizing internal services, orchestration with Kubernetes and experimentation with Red Hat OpenShift. Focus on environment reproducibility and consistent deploys between dev and prod.',
            'process.title':        'How I work',
            'process.lead':         'A lean cycle to take an AI idea from paper to production.',
            'process.s1.title':     'Understand the problem',
            'process.s1.desc':      'Talk to stakeholders, map the current workflow and the data available.',
            'process.s2.title':     'Explore the data',
            'process.s2.desc':      'Exploratory analysis, cleaning and defining what the model needs to know.',
            'process.s3.title':     'Prototype the agent',
            'process.s3.desc':      'Build the flow with LangChain/LangGraph, pick the LLM and tune prompts.',
            'process.s4.title':     'Evaluate &amp; measure',
            'process.s4.desc':      'Manual tests, observability with LangSmith and adjustments from real feedback.',
            'process.s5.title':     'Deploy with DevOps',
            'process.s5.desc':      'Containerization, orchestration and monitoring — reproducible and reliable delivery.',
            'skills.title':         'Skills',
            'skills.lead':          'Three balanced tracks: AI/ML, Data &amp; Analytics and DevOps.',
            'skills.t1.title':      'AI &amp; Machine Learning',
            'skills.t2.title':      'Data &amp; Analytics',
            'skills.t3.title':      'DevOps &amp; Infra',
            'skills.langTitle':     'Languages',
            'skills.lang1':         '— Native',
            'skills.lang2':         '— Intermediate',
            'skills.lang3':         '— Basic',
            'certs.title':          'Certifications',
            'certs.c1.name':        'AWS Certified AI Practitioner',
            'certs.c1.org':         'Amazon Web Services',
            'certs.c2.name':        'Generative AI and AI Agents with Amazon BedRock',
            'certs.c2.org':         'Amazon Web Services',
            'certs.c3.name':        'Cloud-Native Development with OpenShift and Kubernetes',
            'certs.c3.org':         'Red Hat',
            'certs.c4.name':        'Machine Learning with Python',
            'certs.c4.org':         'IBM',
            'certs.c5.name':        'Foundation: Introduction to Agent Observability &amp; Evaluations',
            'certs.c5.org':         'LangChain Academy',
            'certs.c6.name':        'Deep Learning with PyTorch',
            'certs.c6.org':         'IBM',
            'certs.c7.name':        'Deep Learning with Keras and TensorFlow',
            'certs.c7.org':         'IBM',
            'education.title':      'Education',
            'education.b1.badge':   'In progress',
            'education.b1.degree':  'Postgraduate in Data Science',
            'education.b1.school':  'Descomplica UniAméricas',
            'education.b1.period':  'April 2026 — Present',
            'education.b2.degree':  'Associate degree in Systems Analysis and Development',
            'education.b2.school':  'UNIP — Universidade Paulista · Limeira, SP',
            'education.b2.period':  'Jan 2022 — Dec 2024',
            'beyond.title':         'Beyond the code',
            'beyond.p1':            'Off-screen, I enjoy talking tech in communities, listening to product and sci-fi podcasts, and losing time calculating the optimal move in a board game. I believe part of what makes a good AI engineer is staying curious about the world outside the data.',
            'beyond.p2':            'I\'m from Limeira, in the countryside of São Paulo state, and have been working remotely for over a year — I grew to enjoy the slower pace and to turn commuting time into reading and study time.',
            'beyond.p3':            'A small curiosity: I\'ve found myself explaining RAG to a friend who only wanted to know why his chatbot wouldn\'t answer questions about his own product.',
            'contact.title':        'Contact',
            'contact.lead':         'Got an AI project, an idea to validate, or want to talk MLOps? Let\'s chat.',
            'contact.email':        'Email',
            'contact.cv':           'Download resume (PDF)',
            'footer.tag':           'Building the future, one AI agent at a time.',
        },
    };

    /* ---------- Estado ---------- */
    const STORAGE_KEY = 'jpr.lang';
    const DEFAULT_LANG = 'pt';

    let currentLang = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
    if (!translations[currentLang]) currentLang = DEFAULT_LANG;

    /* ---------- i18n ---------- */
    function applyLang(lang) {
        const dict = translations[lang];
        if (!dict) return;

        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            const value = dict[key];
            if (value == null) return;
            el.innerHTML = value;
        });

        // Meta description
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && dict['meta.description']) {
            metaDesc.setAttribute('content', dict['meta.description']);
        }

        // Toggle visual
        document.querySelectorAll('.lang-toggle__btn').forEach((btn) => {
            const isActive = btn.dataset.lang === lang;
            btn.classList.toggle('is-active', isActive);
            btn.setAttribute('aria-pressed', String(isActive));
        });

        currentLang = lang;
        localStorage.setItem(STORAGE_KEY, lang);
    }

    function initLangToggle() {
        document.querySelectorAll('.lang-toggle__btn').forEach((btn) => {
            btn.addEventListener('click', () => applyLang(btn.dataset.lang));
        });
    }

    /* ---------- Cards expansíveis ---------- */
    function initProjectCards() {
        document.querySelectorAll('[data-project]').forEach((card) => {
            const header = card.querySelector('.project-card__header');
            if (!header) return;
            header.addEventListener('click', () => {
                const open = card.classList.toggle('is-open');
                header.setAttribute('aria-expanded', String(open));
            });
        });
    }

    /* ---------- Reveal on scroll ---------- */
    function initReveal() {
        const targets = document.querySelectorAll(
            '.section, .hero, .timeline__item, .project-card, .track, .cert, .education__item, .contact-card, .process__step'
        );
        targets.forEach((el) => el.classList.add('reveal'));

        if (!('IntersectionObserver' in window)) {
            targets.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        io.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
        );

        targets.forEach((el) => io.observe(el));
    }

    /* ---------- Menu mobile ---------- */
    function initMobileMenu() {
        const toggle = document.querySelector('.nav__toggle');
        const list = document.querySelector('.nav__list');
        if (!toggle || !list) return;

        const close = () => {
            list.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
        };

        toggle.addEventListener('click', () => {
            const isOpen = list.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', String(isOpen));
        });

        list.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', close);
        });
    }

    /* ---------- Ano dinâmico ---------- */
    function initYear() {
        const el = document.getElementById('year');
        if (el) el.textContent = new Date().getFullYear();
    }

    /* ---------- Boot ---------- */
    function init() {
        // Aplica idioma ANTES do reveal para evitar flicker de texto
        applyLang(currentLang);
        initLangToggle();
        initProjectCards();
        initMobileMenu();
        initYear();
        initReveal();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
