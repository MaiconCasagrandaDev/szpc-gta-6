// ===== SELEÇÃO DE ELEMENTOS DO DOM =====
const menu = document.getElementById("menu");
const blocos = document.querySelectorAll(".aparecer");
const video = document.querySelector(".capa-video");
const capa = document.querySelector(".capa");
const capaPainel = document.querySelector(".capa-painel");
const capaConteudo = document.querySelector(".capa-conteudo");
const capaBarra = document.querySelector(".capa-barra")
const capaSeta = document.querySelector(".capa-seta");


// ===== FUNCIONALIDADE 1: MENU COM SCROLL =====
// Adiciona classe "menu-rolado" quando o usuário faz scroll, ocultando o menu
if (menu) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            menu.classList.add("menu-rolado");
        } else {
            menu.classList.remove("menu-rolado");
        }
    });
};

// ===== FUNCIONALIDADE 2: ANIMAÇÃO DE APARECIMENTO (INTERSECTION OBSERVER) =====
// Faz com que elementos com classe "aparecer" se tornem visíveis quando entram na viewport
if (blocos.length) {
    const observador = new IntersectionObserver(function (entradas) {
        console.log('alguma coisa');

        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visivel")
            }
        })
    });

    blocos.forEach(function (bloco) {
        observador.observe(bloco);
    });
}

// ===== FUNCIONALIDADE 3: ANIMAÇÃO DO VÍDEO COM GSAP E SCROLL TRIGGER =====
// Anima o vídeo enquanto o usuário faz scroll, com efeito de reprodução sincronizada
if (window.gsap && window.ScrollTrigger && video && capa && capaPainel && capaConteudo) {
    gsap.registerPlugin(ScrollTrigger);

    // Configurações do vídeo: silencioso e compatível com mobile
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("playsinline", "true");

    // Função para iniciar a reprodução do vídeo
    const tocarVideo = function () {
        const playPromise = video.play();

        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(function () {
            });
        }
    };

    // Inicia a reprodução quando o vídeo estiver pronto
    if (video.readyState >= 2) {
        tocarVideo();
    } else {
        video.addEventListener("loadeddata", tocarVideo, { once: true });
    }

    // Timeline 1: Anima a opacidade do vídeo e desaparece conteúdo durante o scroll
    gsap.timeline({
        scrollTrigger: {
            trigger: capa,
            start: "top top",
            end: "+=2500",
            scrub: 1,
            pin: true,
        }
    })
        .to(video, { opacity: 1, ease: "none" }, 0)
        .to(".capa-conteudo, .capa-barra, .capa-seta", {
            opacity: 0,
            y: -40,
            scale: 0.6,
            duration: 0.1,
            ease: "none",
        }, 0.02)

    // Timeline 2: Sincroniza o progresso do vídeo com o scroll do usuário
    gsap.to(video, {
        currentTime: function () {
            if (!video.duration || Number.isNaN(video.duration)) {
                return 0;
            }

            return video.duration;
        },
        ease: "none",
        scrollTrigger: {
            trigger: capa,
            start: "top top",
            end: "+=1200",
            scrub: 1.2,
            invalidateOnRefresh: true,
        }
    });
}

