// DADOS DOS ESCRITÓRIOS DE SÃO CARLOS / SP
const officesData = [
    { 
        id: 1, 
        name: "Camfella e Amato Advogados",
        areas: ["Cível", "Trabalhista", "Empresarial"], 
        oab: "São Carlos / SP", 
        address: "São Carlos - SP",
        time: "10 min", 
        stars: "★★★★★", 
        rating: "5.0", 
        lat: -22.0152, 
        lng: -47.8912, 
        desc: "Atuação especializada em consultoria e assessoria jurídica, Direito Cível, Trabalhista e Empresarial.",
        photos: [
            { label: "Fachada", url: "img/camfellaExt.jpg" },
            { label: "Interior", url: "img/camfellaInt.jpg" }
        ]
    },
    { 
        id: 2, 
        name: "Bravo & Arruda Sociedade de Advogados",
        areas: ["Previdenciário", "Trabalhista", "Família", "Cível"], 
        oab: "São Carlos / SP", 
        address: "São Carlos - SP",
        time: "12 min", 
        stars: "★★★★★", 
        rating: "5.0", 
        lat: -22.0185, 
        lng: -47.8894, 
        desc: "Sociedade de advogados focada em Direito Previdenciário, Trabalhista, Família e Soluções Cíveis.",
        photos: [
            { label: "Fachada", url: "img/bravoearrudaExt.jpg" },
        ]
    },
    { 
        id: 3, 
        name: "Lopes Vieira Advogados Associados",
        areas: ["Tributário", "Empresarial", "Cível"], 
        oab: "São Carlos / SP", 
        address: "São Carlos - SP",
        time: "15 min", 
        stars: "★★★★★", 
        rating: "5.0", 
        lat: -22.0124, 
        lng: -47.8951, 
        desc: "Escritório especializado em planejamento tributário, defesa empresarial e contencioso cível.",
        photos: [
            { label: "Fachada", url: "img/lopesvieiraExt.jpg" },
            { label: "Interior", url: "img/lopesvieiraInt.jpg" }
        ]
    },
    { 
        id: 4, 
        name: "Burihan Advogados",
        areas: ["Consumidor", "Cível"], 
        oab: "São Carlos / SP", 
        address: "São Carlos - SP",
        time: "10 min", 
        stars: "★★★★★", 
        rating: "5.0", 
        lat: -22.0168, 
        lng: -47.8903, 
        desc: "Atendimento focado em Direito Bancário, Defesa do Consumidor, Contratos e Cível Geral.",
        photos: [
            { label: "Fachada", url: "img/burihanExt.jpg" },
        ]
    },
    { 
        id: 5, 
        name: "GALLO ADVOCACIA",
        areas: ["Cível", "Família", "Trabalhista", "Criminal", "Consumidor"], 
        oab: "São Carlos / SP", 
        address: "São Carlos - SP",
        time: "15 min", 
        stars: "★★★★★", 
        rating: "5.0", 
        lat: -22.0141, 
        lng: -47.8932, 
        desc: "Advocacia especializada, consultoria preventiva e contenciosa para pessoas físicas e jurídicas.",
        photos: [
            { label: "Fachada", url: "img/galloExt.jpg" },
            { label: "Interior", url: "img/galloInt.jpg" }
        ]
    },
    { 
        id: 6, 
        name: "Novaes Ribeiro Advogados Associados",
        areas: ["Cível", "Família", "Trabalhista", "Consumidor"], 
        oab: "Tel: (16) 99146-9908", 
        address: "R. Padre Teixeira, 1707, Sl 02 - Centro, São Carlos/SP",
        time: "15 min", 
        stars: "★★★★★", 
        rating: "5.0 (71)", 
        lat: -22.0163, 
        lng: -47.8921, 
        desc: "Serviços jurídicos integrados com atendimento personalizado e estrutura corporativa completa no centro de São Carlos.",
        photos: [
            { label: "Fachada", url: "img/novaesExt.jpg" },
            { label: "Interior", url: "img/novaesInt.jpg" }
        ]
    }
];

// SVGs DO TEMA SOL / LUA
const moonSVG = `<svg id="theme-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

const sunSVG = `<svg id="theme-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;

// 1. ALTERNÂNCIA DE TEMA (CLARO / ESCURO)
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.innerHTML = isDark ? sunSVG : moonSVG;
    }
    localStorage.setItem('veris-theme', isDark ? 'dark' : 'light');
}

function loadTheme() {
    const savedTheme = localStorage.getItem('veris-theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        const themeBtn = document.getElementById('theme-toggle');
        if (themeBtn) {
            themeBtn.innerHTML = sunSVG;
        }
    }
}

// 2. ALTERNÂNCIA DE TELAS
function switchView(viewId) {
    document.querySelectorAll('.view-screen').forEach(screen => screen.classList.remove('active'));
    document.getElementById(viewId)?.classList.add('active');
    document.getElementById('sidebar')?.classList.add('hidden');
    closeRightDrawer();
}

// 3. LISTA DE ESCRITÓRIOS FILTRADA PELA ÁREA ESCOLHIDA
let selectedLegalArea = '';
let selectedOfficeData = null;

function renderOfficeList() {
    const listContainer = document.getElementById('office-list');
    if (!listContainer) return;
    listContainer.innerHTML = '';

    const matchingOffices = officesData.filter(office => (office.areas || []).includes(selectedLegalArea));
    const emptyMessage = document.getElementById('no-offices-message');
    if (emptyMessage) emptyMessage.classList.toggle('hidden', matchingOffices.length > 0);

    matchingOffices.forEach(office => {
        const li = document.createElement('li');
        li.className = 'office-item';
        li.tabIndex = 0;
        li.setAttribute('role', 'button');
        li.innerHTML = `
            <div class="office-info-main">
                <span class="office-name-title">${office.name}</span>
                <span class="office-stars">${office.stars}</span>
            </div>
            <span class="office-open-hint">Ver detalhes →</span>
        `;
        li.onclick = () => selectOffice(office, li);
        li.onkeydown = event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectOffice(office, li); } };
        listContainer.appendChild(li);
    });

    const label = document.getElementById('selected-area-label');
    if (label) label.textContent = `Área selecionada: ${selectedLegalArea}. ${matchingOffices.length} escritório(s) encontrado(s).`;
    document.getElementById('office-detail-content')?.classList.add('hidden');
    document.querySelector('.detail-empty')?.classList.remove('hidden');
    document.querySelectorAll('.office-item').forEach(el => el.classList.remove('selected'));
}

// 4. DETALHES DO ESCRITÓRIO
function selectOffice(office, element) {
    selectedOfficeData = office;
    document.querySelectorAll('.office-item').forEach(el => el.classList.remove('selected'));
    if (element) element.classList.add('selected');

    document.querySelector('.detail-empty')?.classList.add('hidden');
    document.getElementById('office-detail-content')?.classList.remove('hidden');
    document.getElementById('detail-name').innerText = office.name;
    document.getElementById('detail-oab').innerText = office.oab || 'Escritório de advocacia';
    document.getElementById('detail-desc').innerText = office.desc;
    document.getElementById('detail-badge').innerText = `★ ${office.rating} avaliação informada no cadastro`;
    document.getElementById('detail-address').innerText = office.address || 'Endereço não informado';
    document.getElementById('detail-rating').innerText = `${office.rating} • ${office.stars}`;
    const carousel = document.getElementById('photo-carousel');
    carousel.innerHTML = '';
    (office.photos || []).forEach(photo => {
        const img = document.createElement('img');
        img.src = photo.url;
        img.alt = `${photo.label} - ${office.name}`;
        img.className = 'carousel-img';
        carousel.appendChild(img);
    });
}

// 6. PLANOS DE ASSINATURA
function setCycle(months, button) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    let discount = 1;
    if (months === 3) discount = 0.95;
    if (months === 6) discount = 0.90;
    if (months === 12) discount = 0.80;

    const baseStart = 59.90;
    const basePro = 129.90;
    const baseEnterprise = 239.90;

    document.getElementById('price-start').innerHTML = `R$ ${(baseStart * discount).toFixed(2).replace('.', ',')}<span>/mês</span>`;
    document.getElementById('price-pro').innerHTML = `R$ ${(basePro * discount).toFixed(2).replace('.', ',')}<span>/mês</span>`;
    document.getElementById('price-enterprise').innerHTML = `R$ ${(baseEnterprise * discount).toFixed(2).replace('.', ',')}<span>/mês</span>`;
}

// 7. CONTROLO DO PAINEL LATERAL DIREITO (DRAWER)
function showNotifications() {
    document.getElementById('drawer-title').innerText = "Notificações";
    document.getElementById('drawer-notifications-content').classList.remove('hidden');
    document.getElementById('drawer-settings-content').classList.add('hidden');
    openRightDrawer();
}

function openSettings() {
    document.getElementById('drawer-title').innerText = "Configurações";
    document.getElementById('drawer-notifications-content').classList.add('hidden');
    document.getElementById('drawer-settings-content').classList.remove('hidden');
    openRightDrawer();
}

function openRightDrawer() {
    document.getElementById('sidebar')?.classList.add('hidden');
    document.getElementById('right-drawer')?.classList.remove('hidden');
    document.getElementById('drawer-overlay')?.classList.remove('hidden');
}

function closeRightDrawer() {
    document.getElementById('right-drawer')?.classList.add('hidden');
    document.getElementById('drawer-overlay')?.classList.add('hidden');
}

// 8. LISTENERS INICIAIS
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();

    document.getElementById('menu-toggle')?.addEventListener('click', () => {
        closeRightDrawer();
        document.getElementById('sidebar')?.classList.remove('hidden');
    });

    document.getElementById('menu-close')?.addEventListener('click', () => {
        document.getElementById('sidebar')?.classList.add('hidden');
    });

    // Impede que qualquer formulário navegue/recarregue a página por padrão.
    // Cada etapa controla explicitamente para qual tela o usuário deve avançar.
    const clientForm = document.getElementById('client-form');
    clientForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        switchView('view-legal-area');
    });

    const areaForm = document.getElementById('area-form');
    areaForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        const selectedArea = new FormData(areaForm).get('legal-area');

        if (!selectedArea) {
            areaForm.reportValidity();
            return;
        }

        selectedLegalArea = String(selectedArea);
        renderOfficeList();
        switchView('view-app');
    });

    const lawyerForm = document.getElementById('lawyer-form');
    lawyerForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        switchView('view-plans');
    });

    // Links de navegação com href="#" não devem alterar a posição/URL da página.
    document.querySelectorAll('.sidebar-nav a[href="#"]').forEach((link) => {
        link.addEventListener('click', (event) => event.preventDefault());
    });
});
// Gera um código fictício apenas para demonstrar o fluxo da interface.
function generateDemoCode() {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const input = document.getElementById('verification-code');
    if (input) input.value = code;
    const feedback = document.getElementById('verification-feedback');
    if (feedback) {
        feedback.textContent = 'Código de demonstração gerado. Não é um código oficial da OAB.';
        feedback.className = 'verification-feedback';
    }
}


// 9. CHAT DEMONSTRATIVO CLIENTE <-> ESCRITÓRIO
function openChat() {
    const officeName = selectedOfficeData?.name || 'Escritório selecionado';
    const nameEl = document.getElementById('chat-office-name');
    const avatarEl = document.getElementById('chat-office-avatar');
    if (nameEl) nameEl.textContent = officeName;
    if (avatarEl) avatarEl.textContent = officeName.trim().charAt(0).toUpperCase() || 'E';

    const messages = document.getElementById('chat-messages');
    if (messages && !messages.dataset.initialized) {
        messages.innerHTML = `
            <div class="chat-day-divider"><span>Hoje</span></div>
            <div class="chat-message received">
                <div class="chat-bubble">Olá! Seja bem-vindo(a). Como podemos ajudar?</div>
                <time>09:30</time>
            </div>
            <div class="chat-message sent">
                <div class="chat-bubble">Olá! Gostaria de obter mais informações sobre o atendimento.</div>
                <time>09:32</time>
            </div>
        `;
        messages.dataset.initialized = 'true';
    }
    switchView('view-chat');
    setTimeout(() => document.getElementById('chat-message-input')?.focus(), 50);
}

function sendChatMessage(event) {
    event.preventDefault();
    const input = document.getElementById('chat-message-input');
    const messages = document.getElementById('chat-messages');
    const text = input?.value.trim();
    if (!text || !messages) return;

    const now = new Date();
    const time = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const message = document.createElement('div');
    message.className = 'chat-message sent';
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.textContent = text;
    const timestamp = document.createElement('time');
    timestamp.textContent = time;
    message.append(bubble, timestamp);
    messages.appendChild(message);
    input.value = '';
    messages.scrollTop = messages.scrollHeight;
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('chat-form')?.addEventListener('submit', sendChatMessage);
});

// PAINEL DO ADVOGADO — CONVERSAS COM IDENTIFICAÇÃO ANONIMIZADA
let selectedLawyerPlan = '';
let activeLawyerClient = 1;
const lawyerDemoConversations = {
  1: [{from:'received',text:'Olá, gostaria de saber mais sobre o atendimento.',time:'09:32'},{from:'sent',text:'Olá, Cliente 1! Claro, podemos conversar. Como posso ajudar?',time:'09:35'}],
  2: [{from:'received',text:'Tenho uma dúvida sobre os documentos necessários.',time:'Ontem'},{from:'sent',text:'Olá, Cliente 2! Posso orientar você sobre as informações iniciais.',time:'Ontem'}],
  3: [{from:'received',text:'Obrigado pelo retorno!',time:'Seg.'},{from:'sent',text:'Estamos à disposição, Cliente 3.',time:'Seg.'}]
};
function selectLawyerPlan(planName) {
  selectedLawyerPlan = planName;
  const label = document.getElementById('lawyer-active-plan');
  if (label) label.textContent = `Plano ${planName}`;
  renderLawyerConversation(1);
  switchView('view-lawyer-chat');
}
function renderLawyerConversation(clientNumber) {
  activeLawyerClient = clientNumber;
  const title = document.getElementById('lawyer-active-client');
  const avatar = document.getElementById('lawyer-active-avatar');
  const input = document.getElementById('lawyer-chat-input');
  const messages = document.getElementById('lawyer-chat-messages');
  if (title) title.textContent = `Cliente ${clientNumber}`;
  if (avatar) avatar.textContent = String(clientNumber);
  if (input) input.placeholder = `Responder ao Cliente ${clientNumber}...`;
  if (!messages) return;
  messages.innerHTML = '<div class="chat-day-divider"><span>Conversa</span></div>';
  (lawyerDemoConversations[clientNumber] || []).forEach(item => {
    const row = document.createElement('div'); row.className = `chat-message ${item.from}`;
    const bubble = document.createElement('div'); bubble.className = 'chat-bubble'; bubble.textContent = item.text;
    const stamp = document.createElement('time'); stamp.textContent = item.time;
    row.append(bubble, stamp); messages.appendChild(row);
  });
  messages.scrollTop = messages.scrollHeight;
}
function openLawyerConversation(clientNumber, button) {
  document.querySelectorAll('.lawyer-conversation').forEach(item => item.classList.remove('active'));
  if (button) button.classList.add('active');
  renderLawyerConversation(clientNumber);
}
function sendLawyerChatMessage(event) {
  event.preventDefault();
  const input = document.getElementById('lawyer-chat-input');
  const messages = document.getElementById('lawyer-chat-messages');
  const content = input && input.value.trim();
  if (!content || !messages) return;
  const time = new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
  lawyerDemoConversations[activeLawyerClient].push({from:'sent',text:content,time});
  const row = document.createElement('div'); row.className = 'chat-message sent';
  const bubble = document.createElement('div'); bubble.className = 'chat-bubble'; bubble.textContent = content;
  const stamp = document.createElement('time'); stamp.textContent = time;
  row.append(bubble,stamp); messages.appendChild(row);
  input.value = ''; messages.scrollTop = messages.scrollHeight;
}
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('lawyer-chat-form')?.addEventListener('submit', sendLawyerChatMessage);
});
