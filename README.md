# 🎮 GTA VI - Landing Page (Projeto de Estudo)

Uma landing page interativa e moderna inspirada no lançamento de **Grand Theft Auto VI**, desenvolvida como projeto de estudo para praticar manipulação do DOM, animações avançadas orientadas ao scroll e design responsivo.

---

## ✨ Funcionalidades Principais

- 🎬 **Animação de Vídeo Sincronizada com Scroll (GSAP & ScrollTrigger)**: O progresso da reprodução do vídeo de capa e a opacidade dos elementos são controlados dinamicamente conforme o usuário rola a página.
- 👁️ **Efeito Reveal (Intersection Observer)**: Animação suave de entrada dos blocos de conteúdo (`.aparecer`) assim que entram na área de visualização do navegador (*viewport*).
- 📜 **Menu de Navegação Inteligente**: O menu superior oculta-se automaticamente ao rolar a página para baixo para melhorar a imersão na navegação.
- 📱 **Design Totalmente Responsivo**: Adaptado para telas de computadores, tablets e dispositivos móveis.
- 🎨 **Estilização Moderna**: Interface com estética dark mode, gradientes, tipografia personalizada e efeitos de brilho/sombra.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estruturação semântica da página.
- **CSS3**: Estilização flexível com Flexbox, animações `@keyframes` e media queries para responsividade.
- **JavaScript (ES6+)**: Lógica de navegação, observadores e controle de eventos DOM.
- **[GSAP (GreenSock Animation Platform)](https://greensock.com/gsap/) & ScrollTrigger**: Animações de alta performance vinculadas à rolagem da página.
- **Google Fonts**: Fontes *Oswald* e *Questrial*.

---

## 📂 Estrutura do Projeto

```text
gta-vi/
├── assets/                  # Imagens, ícones e arquivos de mídia (vídeo)
│   ├── gta-box-art.jpeg
│   ├── video-capa.mp4
│   ├── card-trailer.png
│   ├── icone-play.png
│   └── seta-baixo.png
├── css/
│   └── style.css            # Estilos globais e componentes da interface
├── js/
│   └── script.js            # Lógica JS (GSAP, IntersectionObserver, Scroll)
├── index.html               # Estrutura principal da página
└── README.md                # Documentação do projeto
```

---

## 🚀 Como Executar o Projeto

1. **Clonar ou Baixar o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/gta-vi.git
   ```

2. **Navegar até a pasta do projeto:**
   ```bash
   cd gta-vi
   ```

3. **Abrir a aplicação:**
   - Basta abrir o arquivo [`index.html`](file:///C:/Users/not/OneDrive/%C3%81rea%20de%20Trabalho/gta-vi/index.html) diretamente no seu navegador de preferência.
   - Ou utilize a extensão **Live Server** no VS Code para uma melhor experiência com hot-reload.

---

## 🎓 Aprendizados Práticos

Neste projeto foram trabalhados conceitos fundamentais do desenvolvimento web moderno:

1. **Animações vinculadas ao Scroll (Scroll-driven animations)** com a biblioteca GSAP:
   ```javascript
   gsap.to(video, {
       currentTime: function () { return video.duration; },
       scrollTrigger: { trigger: capa, start: "top top", end: "+=1200", scrub: 1.2 }
   });
   ```
2. **Uso eficiente do Intersection Observer API** para carregar/exibir elementos somente quando visíveis no ecrã.
3. **Organização e arquitetura limpa de arquivos CSS e JS**.

---

## 📄 Nota de Isenção

Este é um projeto desenvolvido estritamente para **fins educacionais e de estudo**. As marcas, imagens e nomes relacionados a *Grand Theft Auto* e *Rockstar Games* pertencem aos seus respectivos proprietários.
