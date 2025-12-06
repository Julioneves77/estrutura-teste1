// ============================================
// USUÁRIOS FIXOS (APENAS EM MEMÓRIA)
// ============================================

const usuariosMock = [
    {
        nome: "Administrador",
        email: "admin@atendimentovirtual.com",
        role: "admin"
    },
    {
        nome: "Financeiro",
        email: "financeiro@atendimentovirtual.com",
        role: "financeiro"
    },
    {
        nome: "Atendente",
        email: "atendente@atendimentovirtual.com",
        role: "atendente"
    }
];

let currentUser = usuariosMock[0]; // SEMPRE admin
let userRole = "admin";

// ============================================
// DADOS MOCK
// ============================================

const tiposCertidao = [
    "Certidão Criminal Federal",
    "Certidão Eleitoral",
    "Certidão de Antecedentes Criminais da PF",
    "Certidão Criminal Estadual",
    "Certidão Cível Federal",
    "Certidão Cível Estadual",
    "Certidão CND",
    "Certidão CPF Regular"
];

let listaTickets = [];
let ticketAtual = null; // Ticket sendo visualizado no modal

// ============================================
// INICIALIZAÇÃO DE DADOS MOCK
// ============================================

function inicializarDadosMock() {
    if (listaTickets.length > 0) return;

    listaTickets = [
        {
            id: "T001",
            codigo: "T001",
            dominio: "portalcertidao.org",
            nome: "João Silva",
            cpf: "123.456.789-00",
            telefone: "(61) 99999-0001",
            tipoCertidao: "Certidão Criminal Federal",
            prioridade: true,
            status: "EM_OPERACAO",
            operador: null,
            dataCadastro: "2025-12-06T10:15:00",
            dataConclusao: null,
            dadosSolicitacao: {
                tipoPessoa: "Física",
                dataNascimento: "1990-01-01",
                genero: "Masculino",
                estadoEmissao: "DF",
                cidadeEmissao: "Ceilândia",
                email: "joao@example.com"
            },
            historico: []
        },
        {
            id: "T002",
            codigo: "T002",
            dominio: "portalcertidao.org",
            nome: "Maria Souza",
            cpf: "987.654.321-00",
            telefone: "(61) 98888-0002",
            tipoCertidao: "Certidão Eleitoral",
            prioridade: false,
            status: "CONCLUIDO",
            operador: "Atendente",
            dataCadastro: "2025-12-06T09:30:00",
            dataConclusao: "2025-12-06T10:00:00",
            dadosSolicitacao: {
                tipoPessoa: "Física",
                dataNascimento: "1985-05-10",
                genero: "Feminino",
                estadoEmissao: "DF",
                cidadeEmissao: "Taguatinga",
                email: "maria@example.com"
            },
            historico: [
                {
                    dataHora: "2025-12-06T10:00:00",
                    usuario: "Atendente",
                    acao: "Conclusão",
                    novoStatus: "CONCLUIDO",
                    mensagem: "Certidão processada com sucesso."
                }
            ]
        },
        {
            id: "T003",
            codigo: "T003",
            dominio: "portalcertidao.org",
            nome: "Pedro Oliveira",
            cpf: "111.222.333-44",
            telefone: "(61) 97777-0003",
            tipoCertidao: "Certidão de Antecedentes Criminais da PF",
            prioridade: true,
            status: "GERAL",
            operador: null,
            dataCadastro: "2025-12-06T11:00:00",
            dataConclusao: null,
            dadosSolicitacao: {
                tipoPessoa: "Física",
                dataNascimento: "1992-03-15",
                genero: "Masculino",
                estadoEmissao: "DF",
                cidadeEmissao: "Brasília",
                email: "pedro@example.com"
            },
            historico: []
        },
        {
            id: "T004",
            codigo: "T004",
            dominio: "portalcertidao.org",
            nome: "Ana Costa",
            cpf: "555.666.777-88",
            telefone: "(61) 96666-0004",
            tipoCertidao: "Certidão Criminal Estadual",
            prioridade: false,
            status: "EM_OPERACAO",
            operador: "Atendente",
            dataCadastro: "2025-12-06T08:00:00",
            dataConclusao: null,
            dadosSolicitacao: {
                tipoPessoa: "Física",
                dataNascimento: "1988-07-20",
                genero: "Feminino",
                estadoEmissao: "DF",
                cidadeEmissao: "Samambaia",
                email: "ana@example.com"
            },
            historico: [
                {
                    dataHora: "2025-12-06T08:30:00",
                    usuario: "Administrador",
                    acao: "Atribuição",
                    novoStatus: "EM_OPERACAO",
                    mensagem: "Ticket atribuído ao atendente."
                }
            ]
        }
    ];
}

// ============================================
// NAVEGAÇÃO ENTRE SEÇÕES
// ============================================

function mostrarSecao(idSecao) {
    const secoes = [
        "sec-dashboard",
        "sec-tickets",
        "sec-relatorios",
        "sec-estatisticas",
        "sec-usuarios"
    ];

    // Esconder todas as seções
    secoes.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.style.display = (id === idSecao) ? "block" : "none";
    });

    // Atualizar botões da sidebar
    document.querySelectorAll('.sidebar-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Ativar botão correspondente (baseado no ID da seção)
    const btnMap = {
        'sec-dashboard': 0,
        'sec-tickets': 1,
        'sec-relatorios': 2,
        'sec-estatisticas': 3,
        'sec-usuarios': 4
    };
    
    const btnIndex = btnMap[idSecao];
    if (btnIndex !== undefined) {
        const sidebarBtns = document.querySelectorAll('.sidebar-btn');
        if (sidebarBtns[btnIndex]) {
            sidebarBtns[btnIndex].classList.add('active');
        }
    }

    // Renderizar conteúdo da seção
    if (idSecao === 'sec-dashboard') {
        renderizarDashboard();
    } else if (idSecao === 'sec-tickets') {
        renderizarTickets('EM_OPERACAO');
    } else if (idSecao === 'sec-relatorios') {
        renderizarRelatorios();
    } else if (idSecao === 'sec-estatisticas') {
        renderizarEstatisticas();
    } else if (idSecao === 'sec-usuarios') {
        renderizarUsuarios();
    }
}

// ============================================
// DASHBOARD
// ============================================

function renderizarDashboard() {
    const total = listaTickets.length;
    const emOperacao = listaTickets.filter(t => t.status === 'EM_OPERACAO').length;
    const concluidos = listaTickets.filter(t => t.status === 'CONCLUIDO').length;
    const prioridade = listaTickets.filter(t => t.prioridade === true).length;

    document.getElementById('dashboard-total').textContent = total;
    document.getElementById('dashboard-em-operacao').textContent = emOperacao;
    document.getElementById('dashboard-concluidos').textContent = concluidos;
    document.getElementById('dashboard-prioridade').textContent = prioridade;
}

// ============================================
// TICKETS
// ============================================

function renderizarTickets(filtroStatus = "EM_OPERACAO") {
    const tbody = document.getElementById('tickets-tbody');
    if (!tbody) return;

    // Atualizar tabs ativas
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const tabMap = {
        'GERAL': 0,
        'EM_OPERACAO': 1,
        'CONCLUIDO': 2
    };
    
    const tabIndex = tabMap[filtroStatus];
    if (tabIndex !== undefined) {
        const tabBtns = document.querySelectorAll('.tab-btn');
        if (tabBtns[tabIndex]) {
            tabBtns[tabIndex].classList.add('active');
        }
    }

    // Filtrar tickets
    const ticketsFiltrados = listaTickets.filter(t => t.status === filtroStatus);

    tbody.innerHTML = '';

    if (ticketsFiltrados.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 30px; color: #999;">Nenhum ticket encontrado.</td></tr>';
        return;
    }

    ticketsFiltrados.forEach(ticket => {
        const row = document.createElement('tr');
        
        // Aplicar cor por status
        if (ticket.status === 'CONCLUIDO') {
            row.className = 'linha-concluido';
        } else if (ticket.status === 'EM_OPERACAO') {
            row.className = 'linha-em-operacao';
        } else {
            row.className = 'linha-geral';
        }

        const prioridadeClass = ticket.prioridade ? 'prioridade-sim' : 'prioridade-nao';
        const prioridadeTexto = ticket.prioridade ? 'Sim' : 'Não';

        row.innerHTML = `
            <td>${ticket.codigo}</td>
            <td>${ticket.cpf}</td>
            <td>${ticket.nome}</td>
            <td>${ticket.telefone}</td>
            <td class="${prioridadeClass}">${prioridadeTexto}</td>
            <td>${ticket.tipoCertidao}</td>
            <td>
                ${ticket.operador === null ? `<button class="btn-primary btn-small" onclick="atribuirTicket('${ticket.id}')">Atribuir</button>` : ''}
                <button class="btn-secondary btn-small" onclick="abrirDetalhesTicket('${ticket.id}')" style="margin-left: 6px;">Detalhar</button>
            </td>
        `;

        tbody.appendChild(row);
    });
}

// ============================================
// ATRIBUIÇÃO DE TICKET
// ============================================

function atribuirTicket(id) {
    const ticket = listaTickets.find(t => t.id === id);
    if (!ticket) return;

    if (ticket.operador && ticket.operador !== currentUser.nome) {
        if (!confirm(`Este ticket já está atribuído a ${ticket.operador}. Deseja reatribuir para você?`)) {
            return;
        }
    }

    ticket.operador = currentUser.nome;
    ticket.status = 'EM_OPERACAO';

    // Adicionar ao histórico
    const agora = new Date().toISOString();
    ticket.historico.push({
        dataHora: agora,
        usuario: currentUser.nome,
        acao: "Atribuição",
        novoStatus: "EM_OPERACAO",
        mensagem: `Ticket atribuído a ${currentUser.nome}.`
    });

    // Re-renderizar
    renderizarTickets('EM_OPERACAO');
    renderizarTickets('GERAL');
    renderizarDashboard();
}

// ============================================
// MODAL DE DETALHES DO TICKET
// ============================================

function abrirDetalhesTicket(id) {
    const ticket = listaTickets.find(t => t.id === id);
    if (!ticket) return;

    ticketAtual = ticket;

    // Atualizar título do modal
    document.getElementById('modal-ticket-titulo').textContent = `Detalhes do Ticket ${ticket.codigo}`;

    // Renderizar aba Dados
    renderizarAbaDados(ticket);

    // Renderizar aba Interação
    renderizarAbaInteracao(ticket);

    // Mostrar modal
    document.getElementById('modal-ticket').style.display = 'flex';
    mostrarAbaModal('dados');
}

function renderizarAbaDados(ticket) {
    const dadosSolicitacao = document.getElementById('dados-solicitacao');
    const dadosTicket = document.getElementById('dados-ticket');

    // Dados da Solicitação
    dadosSolicitacao.innerHTML = `
        <div class="dados-item">
            <label>Nome completo</label>
            <div class="valor">${ticket.nome}</div>
        </div>
        <div class="dados-item">
            <label>CPF</label>
            <div class="valor">${ticket.cpf}</div>
        </div>
        <div class="dados-item">
            <label>Telefone</label>
            <div class="valor">${ticket.telefone}</div>
        </div>
        <div class="dados-item">
            <label>E-mail</label>
            <div class="valor">${ticket.dadosSolicitacao?.email || '-'}</div>
        </div>
        <div class="dados-item">
            <label>Tipo de pessoa</label>
            <div class="valor">${ticket.dadosSolicitacao?.tipoPessoa || '-'}</div>
        </div>
        <div class="dados-item">
            <label>Data de nascimento</label>
            <div class="valor">${ticket.dadosSolicitacao?.dataNascimento || '-'}</div>
        </div>
        <div class="dados-item">
            <label>Gênero</label>
            <div class="valor">${ticket.dadosSolicitacao?.genero || '-'}</div>
        </div>
        <div class="dados-item">
            <label>Estado de emissão</label>
            <div class="valor">${ticket.dadosSolicitacao?.estadoEmissao || '-'}</div>
        </div>
        <div class="dados-item">
            <label>Cidade de emissão</label>
            <div class="valor">${ticket.dadosSolicitacao?.cidadeEmissao || '-'}</div>
        </div>
        <div class="dados-item">
            <label>Tipo de certidão</label>
            <div class="valor">${ticket.tipoCertidao}</div>
        </div>
    `;

    // Dados do Ticket
    const dataCadastro = ticket.dataCadastro ? new Date(ticket.dataCadastro).toLocaleString('pt-BR') : '-';
    const statusTexto = ticket.status === 'GERAL' ? 'Geral' : 
                       ticket.status === 'EM_OPERACAO' ? 'Em operação' : 
                       ticket.status === 'CONCLUIDO' ? 'Concluído' : ticket.status;

    dadosTicket.innerHTML = `
        <div class="dados-item">
            <label>Código</label>
            <div class="valor">${ticket.codigo}</div>
        </div>
        <div class="dados-item">
            <label>Domínio</label>
            <div class="valor">${ticket.dominio}</div>
        </div>
        <div class="dados-item">
            <label>Data de cadastro</label>
            <div class="valor">${dataCadastro}</div>
        </div>
        <div class="dados-item">
            <label>Prioridade</label>
            <div class="valor">${ticket.prioridade ? 'Sim' : 'Não'}</div>
        </div>
        <div class="dados-item">
            <label>Status atual</label>
            <div class="valor">${statusTexto}</div>
        </div>
        <div class="dados-item">
            <label>Operador</label>
            <div class="valor">${ticket.operador || 'Não atribuído'}</div>
        </div>
    `;
}

function renderizarAbaInteracao(ticket) {
    // Limpar campos
    document.getElementById('select-proximo-status').value = '';
    document.getElementById('checkbox-enviar-email').checked = false;
    document.getElementById('textarea-mensagem').value = '';
    document.getElementById('input-anexo').value = '';

    // Renderizar histórico
    renderizarHistorico(ticket);
}

function renderizarHistorico(ticket) {
    const historicoLista = document.getElementById('historico-lista');
    if (!historicoLista) return;

    if (!ticket.historico || ticket.historico.length === 0) {
        historicoLista.innerHTML = '<p style="color: #999; font-style: italic;">Nenhuma interação registrada ainda.</p>';
        return;
    }

    historicoLista.innerHTML = '';

    // Ordenar do mais recente para o mais antigo
    const historicoOrdenado = [...ticket.historico].sort((a, b) => {
        return new Date(b.dataHora) - new Date(a.dataHora);
    });

    historicoOrdenado.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'historico-item';

        const dataHora = new Date(item.dataHora).toLocaleString('pt-BR');

        itemEl.innerHTML = `
            <div class="historico-item-header">
                <span><strong>${item.usuario}</strong> - ${item.acao}</span>
                <span>${dataHora}</span>
            </div>
            ${item.novoStatus ? `<div style="font-size: 13px; color: #666; margin-top: 4px;">Status: ${item.novoStatus}</div>` : ''}
            ${item.mensagem ? `<div class="historico-item-mensagem">${item.mensagem}</div>` : ''}
            ${item.arquivoNome ? `
                <div class="historico-item-anexo">
                    Anexo: <a href="#" onclick="abrirAnexo('${item.arquivoUrl}', '${item.arquivoNome}'); return false;">${item.arquivoNome}</a>
                </div>
            ` : ''}
        `;

        historicoLista.appendChild(itemEl);
    });
}

function mostrarAbaModal(aba) {
    // Esconder todas as abas
    document.getElementById('modal-aba-dados').style.display = 'none';
    document.getElementById('modal-aba-interacao').style.display = 'none';

    // Remover active de todos os botões
    document.querySelectorAll('.modal-tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Mostrar aba selecionada
    if (aba === 'dados') {
        document.getElementById('modal-aba-dados').style.display = 'block';
        document.querySelectorAll('.modal-tab-btn')[0].classList.add('active');
    } else if (aba === 'interacao') {
        document.getElementById('modal-aba-interacao').style.display = 'block';
        document.querySelectorAll('.modal-tab-btn')[1].classList.add('active');
    }
}

function fecharModalTicket() {
    document.getElementById('modal-ticket').style.display = 'none';
    ticketAtual = null;
}

function salvarAtualizacaoTicket() {
    if (!ticketAtual) return;

    const proximoStatus = document.getElementById('select-proximo-status').value;
    const mensagem = document.getElementById('textarea-mensagem').value.trim();
    const enviarEmail = document.getElementById('checkbox-enviar-email').checked;
    const inputAnexo = document.getElementById('input-anexo');

    // Validações
    if (!proximoStatus) {
        alert('Por favor, selecione um próximo status.');
        return;
    }

    if (!mensagem) {
        alert('Por favor, preencha a mensagem.');
        return;
    }

    // Capturar arquivo se houver
    let arquivoNome = null;
    let arquivoUrl = null;
    if (inputAnexo.files.length > 0) {
        const arquivo = inputAnexo.files[0];
        arquivoNome = arquivo.name;
        arquivoUrl = URL.createObjectURL(arquivo);
    }

    // Atualizar status do ticket
    const statusAnterior = ticketAtual.status;
    ticketAtual.status = proximoStatus;

    if (proximoStatus === 'CONCLUIDO') {
        ticketAtual.dataConclusao = new Date().toISOString();
    }

    // Adicionar ao histórico
    const agora = new Date().toISOString();
    ticketAtual.historico.push({
        dataHora: agora,
        usuario: currentUser.nome,
        acao: "Atualização de Status",
        statusAnterior: statusAnterior,
        novoStatus: proximoStatus,
        mensagem: mensagem,
        enviouEmail: enviarEmail,
        arquivoNome: arquivoNome,
        arquivoUrl: arquivoUrl
    });

    // Simular envio de e-mail se necessário
    if (enviarEmail) {
        console.log('E-mail enviado para o cliente:', mensagem);
    }

    // Fechar modal e re-renderizar
    fecharModalTicket();
    renderizarTickets('GERAL');
    renderizarTickets('EM_OPERACAO');
    renderizarTickets('CONCLUIDO');
    renderizarDashboard();
}

function abrirAnexo(url, nome) {
    if (!url) return;
    window.open(url, '_blank');
}

// ============================================
// RELATÓRIOS
// ============================================

function renderizarRelatorios() {
    const tbody = document.getElementById('relatorios-tbody');
    if (!tbody) return;

    // Agrupar por operador
    const operadores = {};
    
    listaTickets.forEach(ticket => {
        const operador = ticket.operador || 'Não atribuído';
        if (!operadores[operador]) {
            operadores[operador] = {
                nome: operador,
                concluidos: 0,
                emOperacao: 0
            };
        }

        if (ticket.status === 'CONCLUIDO') {
            operadores[operador].concluidos++;
        } else if (ticket.status === 'EM_OPERACAO') {
            operadores[operador].emOperacao++;
        }
    });

    tbody.innerHTML = '';

    Object.values(operadores).forEach(op => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${op.nome}</td>
            <td>${op.concluidos}</td>
            <td>${op.emOperacao}</td>
        `;
        tbody.appendChild(row);
    });
}

// ============================================
// ESTATÍSTICAS
// ============================================

function renderizarEstatisticas() {
    const tbody = document.getElementById('estatisticas-tbody');
    if (!tbody) return;

    // Contar por tipo de certidão
    const contagem = {};

    listaTickets.forEach(ticket => {
        const tipo = ticket.tipoCertidao;
        if (!contagem[tipo]) {
            contagem[tipo] = 0;
        }
        contagem[tipo]++;
    });

    tbody.innerHTML = '';

    tiposCertidao.forEach(tipo => {
        const quantidade = contagem[tipo] || 0;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${tipo}</td>
            <td>${quantidade}</td>
        `;
        tbody.appendChild(row);
    });
}

// ============================================
// USUÁRIOS
// ============================================

function renderizarUsuarios() {
    const tbody = document.getElementById('usuarios-tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    usuariosMock.forEach(usuario => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${usuario.nome}</td>
            <td>${usuario.email}</td>
            <td>${usuario.role}</td>
        `;
        tbody.appendChild(row);
    });
}

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    // Mostrar nome do admin
    const userLabel = document.getElementById("usuario-logado");
    if (userLabel && currentUser) {
        userLabel.textContent = `${currentUser.nome} (${currentUser.role})`;
    }

    // Inicializar dados mock
    inicializarDadosMock();

    // Mostrar seção inicial
    mostrarSecao("sec-dashboard");

    // Renderizar todas as seções
    renderizarDashboard();
    renderizarTickets();
    renderizarUsuarios();
    renderizarRelatorios();
    renderizarEstatisticas();
});

