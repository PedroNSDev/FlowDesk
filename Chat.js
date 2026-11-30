const CHAT_NAV_HTML = `<button id="nav-chat"           class="nav-btn"        onclick="switchTab('chat')"><span class="ni">💬</span> Chat <span id="chat-nav-badge" class="chat-nav-badge hidden">0</span></button>`;

const CHAT_TAB_HTML = `
<div id="tab-chat" class="tab-c">
    <div class="ph"><div><div class="pt">Chat</div><div class="ps">Converse com as pessoas do workspace</div></div></div>
    <div class="chat-shell" id="chat-shell">
        <div class="chat-side">
            <div class="chat-side-h">
                <div class="chat-side-acts">
                    <button class="btn btn-p btn-sm" onclick="abrirModalNovoPrivado()">💬 Nova conversa</button>
                    <button class="btn btn-s btn-sm" onclick="abrirModalNovoGrupo()">👥 Novo grupo</button>
                </div>
                <input class="fi" id="chat-busca" placeholder="Buscar conversa..." style="padding:9px 12px" oninput="chatBusca=this.value;renderChatLista()">
            </div>
            <div class="chat-list" id="chat-list"></div>
        </div>
        <div class="chat-main">
            <div class="chat-vazio" id="chat-vazio"><div class="ei">💬</div><div>Selecione uma conversa ou inicie uma nova</div></div>
            <div class="chat-conv hidden" id="chat-conv" ondragover="chatDragOver(event)" ondragleave="chatDragLeave(event)" ondrop="chatDrop(event)">
                <div class="chat-head">
                    <button class="ib chat-back" onclick="fecharChatConversa()">←</button>
                    <div id="chat-head-av"></div>
                    <div class="chat-head-info">
                        <div class="chat-it-name" id="chat-head-nome">—</div>
                        <div class="fhint" id="chat-head-sub" style="margin:0">—</div>
                    </div>
                    <button class="ib hidden" id="chat-head-edit-btn" title="Renomear o grupo" aria-label="Renomear o grupo" onclick="abrirChatRenomear()">✏️</button>
                    <button class="ib" id="chat-head-media-btn" title="Mídia, arquivos e etapas da conversa" aria-label="Mídia, arquivos e etapas da conversa" onclick="abrirChatMidia()">🖼</button>
                    <button class="ib hidden" id="chat-head-info-btn" title="Detalhes do grupo" onclick="abrirChatInfoGrupo()">ⓘ</button>
                </div>
                <div class="chat-pinbar hidden" id="chat-pinbar"></div>
                <div class="chat-msgs" id="chat-msgs"></div>
                <div class="chat-tray hidden" id="chat-tray"></div>
                <div class="chat-compose">
                    <div class="chat-tools">
                        <button type="button" class="ib" title="Enviar arquivo do computador" aria-label="Enviar arquivo do computador" onclick="document.getElementById('chat-file').click()">📎</button>
                        <button type="button" class="ib" title="Referenciar um anexo do workspace" aria-label="Referenciar um anexo do workspace" onclick="chatAbrirPickerArquivo()">🗂</button>
                        <button type="button" class="ib" title="Referenciar uma etapa" aria-label="Referenciar uma etapa" onclick="chatAbrirPickerEtapa()">📋</button>
                        <input type="file" id="chat-file" multiple hidden onchange="chatAddArquivos(this.files);this.value=''">
                    </div>
                    <textarea class="fi" id="chat-input" rows="1" maxlength="4000" placeholder="Digite uma mensagem..." oninput="ajustarChatInput()" onkeydown="chatTecla(event)" onpaste="chatColar(event)"></textarea>
                    <button class="btn btn-p" id="chat-send" onclick="enviarChatMensagem()">Enviar</button>
                </div>
            </div>
        </div>
    </div>
</div>
`;

let chatConversas = [];
let chatAtivaId = null;
let chatMsgs = [];
let chatBusca = '';
let chatTimer = null;
let chatEnviando = false;
let chatIndisponivel = false;
let chatCarregandoConversa = false;
let chatRasc = [];
const chatArq = new Map();
let chatPkArq = null;
let chatFixadas = [];
const chatFixMsgs = new Map();
let chatPinIdx = 0, chatPinsOk = null, chatMidia = [], chatMidiaAba = 'midia', chatMidiaFiltroEtapa = 'todas';
const CHAT_MAX_FIXADAS = 5;
const CHAT_MAX_ITENS = 10;
const CHAT_MAX_BYTES = 25 * 1024 * 1024;
const CHAT_REF_RE = /\[\[(etapa|arquivo|anexo):([^\]\n]{1,300})\]\]/g;

function chatTabAberta() { return document.getElementById('tab-chat').classList.contains('active'); }
function chatNomeUsuario(id) { const u = wsMembers.find(m => m.id === id); return u ? u.nome : 'Ex-membro'; }
function chatHora(iso) { return new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); }
function chatDiaChave(d) { return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`; }
function chatDiaRotulo(iso) {
    const d = new Date(iso), hoje = new Date(), ontem = new Date();
    ontem.setDate(hoje.getDate() - 1);
    if (chatDiaChave(d) === chatDiaChave(hoje)) return 'Hoje';
    if (chatDiaChave(d) === chatDiaChave(ontem)) return 'Ontem';
    return d.toLocaleDateString('pt-BR');
}
function chatDataLista(iso) {
    const d = new Date(iso);
    return chatDiaChave(d) === chatDiaChave(new Date()) ? chatHora(iso) : d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}
function chatTotalNaoLidas() { return chatConversas.reduce((t, c) => t + c.naoLidas, 0); }
function chatNomeConversa(c) {
    if (c.tipo === 'grupo') return c.nome || 'Grupo';
    const outro = c.membros.find(id => id !== currentUser.id);
    return outro ? chatNomeUsuario(outro) : 'Conversa';
}
function chatAvatar(c, tam) {
    const nome = chatNomeConversa(c);
    const estilo = `background:${userColor(nome)};${tam ? `width:${tam}px;height:${tam}px;` : ''}`;
    return c.tipo === 'grupo'
        ? `<div class="chat-av grp" style="${estilo}">👥</div>`
        : `<div class="chat-av" style="${estilo}">${escH(initials(nome))}</div>`;
}

async function carregarChatConversas() {
    const { data: minhas, error } = await sb.from('chat_participantes').select('conversa_id, ultima_leitura').eq('usuario_id', currentUser.id);
    if (error) { chatIndisponivel = true; return false; }
    chatIndisponivel = false;
    let convs = [];
    if (minhas.length) {
        const r = await sb.from('chat_conversas').select('*').in('id', minhas.map(p => p.conversa_id)).eq('workspace_id', currentWorkspace.id);
        convs = r.data || [];
    }
    const ids = convs.map(c => c.id);
    let parts = [], msgs = [];
    if (ids.length) {
        const [rp, rm] = await Promise.all([
            sb.from('chat_participantes').select('conversa_id, usuario_id').in('conversa_id', ids),
            sb.from('chat_mensagens').select('id, conversa_id, usuario_id, conteudo, created_at').in('conversa_id', ids).order('created_at', { ascending: false }).limit(600)
        ]);
        parts = rp.data || [];
        msgs = rm.data || [];
    }
    const leitura = {};
    minhas.forEach(p => { leitura[p.conversa_id] = p.ultima_leitura ? new Date(p.ultima_leitura).getTime() : 0; });
    const aberta = chatTabAberta();
    chatConversas = convs.map(c => {
        const membros = parts.filter(p => p.conversa_id === c.id).map(p => p.usuario_id);
        const lista = msgs.filter(m => m.conversa_id === c.id);
        const naoLidas = (aberta && c.id === chatAtivaId) ? 0
            : lista.filter(m => m.usuario_id !== currentUser.id && new Date(m.created_at).getTime() > leitura[c.id]).length;
        return { ...c, membros, ultima: lista[0] || null, naoLidas };
    }).sort((a, b) => new Date(b.ultima ? b.ultima.created_at : b.created_at) - new Date(a.ultima ? a.ultima.created_at : a.created_at));
    atualizarChatBadge();
    return true;
}

function atualizarChatBadge() {
    const total = chatTotalNaoLidas();
    const b = document.getElementById('chat-nav-badge');
    b.textContent = total > 99 ? '99+' : total;
    b.classList.toggle('hidden', total === 0);
}

function renderChatLista() {
    const el = document.getElementById('chat-list');
    if (chatIndisponivel) {
        el.innerHTML = '<div class="chat-list-vazio">Chat indisponível. Execute o script chat_setup.sql no Supabase para criar as tabelas.</div>';
        return;
    }
    const termo = chatBusca.trim().toLowerCase();
    const lista = chatConversas.filter(c => !termo || chatNomeConversa(c).toLowerCase().includes(termo));
    if (!lista.length) {
        el.innerHTML = `<div class="chat-list-vazio">${chatConversas.length ? 'Nenhuma conversa encontrada.' : 'Nenhuma conversa ainda. Inicie uma conversa ou crie um grupo.'}</div>`;
        return;
    }
    el.innerHTML = lista.map(c => {
        const u = c.ultima;
        let previa = 'Sem mensagens';
        if (u) {
            const prefixo = u.usuario_id === currentUser.id ? 'Você: ' : (c.tipo === 'grupo' ? chatNomeUsuario(u.usuario_id).split(' ')[0] + ': ' : '');
            previa = prefixo + chatPrevia(u.conteudo);
        }
        return `<div class="chat-item ${c.id === chatAtivaId ? 'active' : ''}" onclick="abrirChatConversa(${c.id})">
            ${chatAvatar(c)}
            <div class="chat-it-body">
                <div class="chat-it-top"><div class="chat-it-name">${escH(chatNomeConversa(c))}</div><div class="chat-it-time">${u ? chatDataLista(u.created_at) : ''}</div></div>
                <div class="chat-it-bot"><div class="chat-it-last">${escH(previa)}</div>${c.naoLidas ? `<span class="chat-unread">${c.naoLidas > 99 ? '99+' : c.naoLidas}</span>` : ''}</div>
            </div>
        </div>`;
    }).join('');
}

function renderChatCabecalho() {
    const c = chatConversas.find(x => x.id === chatAtivaId);
    if (!c) return;
    const outro = c.tipo === 'privado' ? wsMembers.find(m => m.id === c.membros.find(id => id !== currentUser.id)) : null;
    document.getElementById('chat-head-av').innerHTML = chatAvatar(c, 38);
    document.getElementById('chat-head-nome').textContent = chatNomeConversa(c);
    document.getElementById('chat-head-sub').textContent = c.tipo === 'grupo' ? `${c.membros.length} membros` : (outro && outro.username ? '@' + outro.username : 'Conversa privada');
    document.getElementById('chat-head-info-btn').classList.toggle('hidden', c.tipo !== 'grupo');
    document.getElementById('chat-head-edit-btn').classList.toggle('hidden', c.tipo !== 'grupo');
}

function renderChatMensagens(forcarFim) {
    const box = document.getElementById('chat-msgs');
    const noFim = forcarFim || box.scrollHeight - box.scrollTop - box.clientHeight < 80;
    const c = chatConversas.find(x => x.id === chatAtivaId);
    const grupo = c && c.tipo === 'grupo';
    if (!chatMsgs.length) {
        box.innerHTML = '<div style="margin:auto;color:var(--muted);font-size:.85rem">Nenhuma mensagem ainda. Diga olá! 👋</div>';
        return;
    }
    let html = '', diaAnt = '', userAnt = null;
    chatMsgs.forEach(m => {
        const dia = chatDiaChave(new Date(m.created_at));
        if (dia !== diaAnt) { html += `<div class="chat-day">${chatDiaRotulo(m.created_at)}</div>`; diaAnt = dia; userAnt = null; }
        const meu = m.usuario_id === currentUser.id;
        const primeiro = userAnt !== m.usuario_id;
        const nome = chatNomeUsuario(m.usuario_id);
        const fix = chatFixadas.some(x => x.mensagem_id === m.id);
        html += `<div class="chat-msg ${meu ? 'me' : ''} ${primeiro ? 'first' : ''}" data-msg="${m.id}">`
            + (grupo && !meu && primeiro ? `<div class="chat-sender" style="color:${userColor(nome)}">${escH(nome)}</div>` : '')
            + chatBolha(m)
            + `<button type="button" class="chat-act${fix ? ' on' : ''}" title="${fix ? 'Desafixar mensagem' : 'Fixar mensagem'}" aria-label="${fix ? 'Desafixar mensagem' : 'Fixar mensagem'}" onclick="chatFixar(${m.id})">📌</button>`
            + `<div class="chat-time">${fix ? '📌 ' : ''}${chatHora(m.created_at)}</div></div>`;
        userAnt = m.usuario_id;
    });
    box.innerHTML = html;
    if (noFim) box.scrollTop = box.scrollHeight;
}

async function abrirChatConversa(id) {
    chatAtivaId = id;
    chatMsgs = [];
    chatRasc = [];
    chatFixadas = [];
    chatRenderBandeja();
    chatRenderPinbar();
    chatCarregandoConversa = true;
    document.getElementById('chat-shell').classList.add('in-conv');
    document.getElementById('chat-vazio').classList.add('hidden');
    document.getElementById('chat-conv').classList.remove('hidden');
    document.getElementById('chat-msgs').innerHTML = '<div style="margin:auto"><div class="spinner"></div></div>';
    renderChatCabecalho();
    renderChatLista();
    const { data } = await sb.from('chat_mensagens').select('*').eq('conversa_id', id).order('created_at', { ascending: false }).limit(200);
    if (chatAtivaId !== id) return;
    chatCarregandoConversa = false;
    chatMsgs = (data || []).reverse();
    await chatPrepararRefs(chatMsgs);
    if (chatAtivaId !== id) return;
    renderChatMensagens(true);
    marcarChatLida();
    chatCarregarFixadas(id);
    if (window.innerWidth > 860) document.getElementById('chat-input').focus();
}

function fecharChatConversa() {
    chatAtivaId = null;
    chatMsgs = [];
    chatRasc = [];
    chatFixadas = [];
    chatRenderBandeja();
    chatRenderPinbar();
    chatCarregandoConversa = false;
    document.getElementById('chat-shell').classList.remove('in-conv');
    document.getElementById('chat-vazio').classList.remove('hidden');
    document.getElementById('chat-conv').classList.add('hidden');
    renderChatLista();
}

async function marcarChatLida() {
    const id = chatAtivaId;
    if (!id) return;
    const c = chatConversas.find(x => x.id === id);
    if (c) c.naoLidas = 0;
    atualizarChatBadge();
    renderChatLista();
    const ultima = chatMsgs[chatMsgs.length - 1];
    await sb.from('chat_participantes').update({ ultima_leitura: ultima ? ultima.created_at : new Date().toISOString() }).eq('conversa_id', id).eq('usuario_id', currentUser.id);
}

function ajustarChatInput() {
    const t = document.getElementById('chat-input');
    t.style.height = 'auto';
    t.style.height = Math.min(t.scrollHeight, 120) + 'px';
}

function chatTecla(e) {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); enviarChatMensagem(); }
}


async function enviarChatMensagem() {
    if (chatEnviando || !chatAtivaId) return;
    const inp = document.getElementById('chat-input');
    const texto = inp.value.trim();
    if (!texto && !chatRasc.length) return;
    chatEnviando = true;
    chatBotaoEnviar(true);
    const conversaId = chatAtivaId;
    const tokens = [];
    try {
        for (const it of chatRasc) {
            if (it.tipo === 'etapa') tokens.push(`[[etapa:${it.id}]]`);
            else if (it.tipo === 'arquivo') tokens.push(`[[arquivo:${it.id}]]`);
            else { if (!it.token) it.token = await chatUpload(it.file, conversaId); tokens.push(it.token); }
        }
    } catch (e) {
        chatEnviando = false; chatBotaoEnviar(false);
        toast('Não foi possível enviar o arquivo: ' + e.message, 'error');
        return;
    }
    const conteudo = [texto, ...tokens].filter(Boolean).join('\n');
    if (conteudo.length > 4000) {
        chatEnviando = false; chatBotaoEnviar(false);
        toast('A mensagem ficou grande demais. Remova itens ou encurte o texto.', 'warning');
        return;
    }
    const { data, error } = await sb.from('chat_mensagens').insert({ conversa_id: conversaId, usuario_id: currentUser.id, conteudo }).select().single();
    chatEnviando = false; chatBotaoEnviar(false);
    if (error) { toast('Não foi possível enviar a mensagem.', 'error'); return; }
    if (chatAtivaId === conversaId) { inp.value = ''; chatRasc = []; chatRenderBandeja(); ajustarChatInput(); }
    await chatPrepararRefs([data]);
    if (chatAtivaId === conversaId && !chatMsgs.some(m => m.id === data.id)) chatMsgs.push(data);
    renderChatMensagens(true);
    await carregarChatConversas();
    marcarChatLida();
}

async function chatTick() {
    if (document.hidden || !currentUser || chatIndisponivel) return;
    const aberta = chatTabAberta();
    const antes = chatTotalNaoLidas();
    const ok = await carregarChatConversas();
    if (aberta) renderChatLista();
    if (!ok) return;
    if (!aberta) {
        if (chatTotalNaoLidas() > antes) toast('Nova mensagem no chat. 💬');
        return;
    }
    if (!chatAtivaId || chatCarregandoConversa) return;
    if (!chatConversas.some(c => c.id === chatAtivaId)) { fecharChatConversa(); return; }
    const ultimoId = chatMsgs.length ? chatMsgs[chatMsgs.length - 1].id : 0;
    const { data } = await sb.from('chat_mensagens').select('*').eq('conversa_id', chatAtivaId).gt('id', ultimoId).order('id', { ascending: true });
    if (data && data.length) {
        await chatPrepararRefs(data);
        data.forEach(m => { if (!chatMsgs.some(x => x.id === m.id)) chatMsgs.push(m); });
        renderChatMensagens(false);
        marcarChatLida();
    }
    renderChatCabecalho();
}

async function iniciarChatBackground() {
    await carregarChatConversas();
    clearInterval(chatTimer);
    chatTimer = setInterval(chatTick, 4000);
}

document.addEventListener('visibilitychange', () => { if (!document.hidden && currentUser) chatTick(); });

function chatPessoaItem(m, checkbox) {
    const tag = checkbox ? 'label' : 'div';
    return `<${tag} class="chat-pick" data-nome="${escH((m.nome + ' ' + (m.username || '')).toLowerCase())}" ${checkbox ? '' : `onclick="iniciarChatPrivado(${m.id})"`}>
        ${checkbox ? `<input type="checkbox" class="chat-sel" value="${m.id}" onchange="contarChatSel()">` : ''}
        <div class="chat-av" style="background:${userColor(m.nome)}">${escH(initials(m.nome))}</div>
        <div style="flex:1;min-width:0"><div class="chat-it-name">${escH(m.nome)}</div><div class="fhint" style="margin:0">@${escH(m.username || '')}</div></div>
    </${tag}>`;
}

function filtrarChatPessoas(termo) {
    const t = termo.trim().toLowerCase();
    document.querySelectorAll('#chat-pessoas .chat-pick').forEach(el => el.classList.toggle('hidden', !!t && !el.dataset.nome.includes(t)));
}

function contarChatSel() {
    const n = document.querySelectorAll('.chat-sel:checked').length;
    const el = document.getElementById('chat-sel-cont');
    if (el) el.textContent = `(${n} selecionado${n === 1 ? '' : 's'})`;
}

function abrirModalNovoPrivado() {
    const outros = wsMembers.filter(m => m.id !== currentUser.id);
    const body = outros.length
        ? `<input class="fi" placeholder="Buscar pessoa..." style="margin-bottom:10px" oninput="filtrarChatPessoas(this.value)"><div id="chat-pessoas">${outros.map(m => chatPessoaItem(m, false)).join('')}</div>`
        : '<div class="fhint">Não há outros membros neste workspace.</div>';
    abrirModal('Nova conversa', body, [{ cls: 'btn-s', label: 'Fechar', action: 'fecharModal()' }]);
}

async function iniciarChatPrivado(outroId) {
    const chave = [currentUser.id, outroId].sort((a, b) => a < b ? -1 : a > b ? 1 : 0).join('-');
    const existente = chatConversas.find(c => c.tipo === 'privado' && c.chave_privada === chave);
    if (existente) { fecharModal(); abrirChatConversa(existente.id); return; }
    let { data: conv } = await sb.from('chat_conversas').select('*').eq('workspace_id', currentWorkspace.id).eq('chave_privada', chave).maybeSingle();
    if (!conv) {
        const r = await sb.from('chat_conversas').insert({ workspace_id: currentWorkspace.id, tipo: 'privado', chave_privada: chave, criado_por: currentUser.id }).select().single();
        if (r.error) { toast('Erro ao criar a conversa.', 'error'); return; }
        conv = r.data;
    }
    const { error } = await sb.from('chat_participantes').upsert(
        [{ conversa_id: conv.id, usuario_id: currentUser.id }, { conversa_id: conv.id, usuario_id: outroId }],
        { onConflict: 'conversa_id,usuario_id', ignoreDuplicates: true }
    );
    if (error) { toast('Erro ao criar a conversa.', 'error'); return; }
    await carregarChatConversas();
    fecharModal();
    abrirChatConversa(conv.id);
}

function abrirModalNovoGrupo() {
    const outros = wsMembers.filter(m => m.id !== currentUser.id);
    if (!outros.length) { toast('Não há outros membros neste workspace.', 'warning'); return; }
    const body = `<div class="fg"><label class="fl">Nome do grupo</label><input class="fi" id="chat-grupo-nome" maxlength="60" placeholder="Ex.: Equipe de design"></div>
        <div class="fl">Membros <span class="fhint" id="chat-sel-cont">(0 selecionados)</span></div>
        <input class="fi" placeholder="Buscar pessoa..." style="margin:6px 0 10px" oninput="filtrarChatPessoas(this.value)">
        <div id="chat-pessoas">${outros.map(m => chatPessoaItem(m, true)).join('')}</div>`;
    abrirModal('Novo grupo', body, [
        { cls: 'btn-s', label: 'Cancelar', action: 'fecharModal()' },
        { cls: 'btn-p', label: 'Criar grupo', action: 'criarChatGrupo()' }
    ]);
}

function chatSelecionados() {
    return [...document.querySelectorAll('.chat-sel:checked')].map(i => wsMembers.find(m => String(m.id) === i.value)).filter(Boolean).map(m => m.id);
}

async function criarChatGrupo() {
    const nome = document.getElementById('chat-grupo-nome').value.trim();
    const sel = chatSelecionados();
    if (!nome) { toast('Informe o nome do grupo.', 'warning'); return; }
    if (!sel.length) { toast('Selecione ao menos um membro.', 'warning'); return; }
    const r = await sb.from('chat_conversas').insert({ workspace_id: currentWorkspace.id, tipo: 'grupo', nome, criado_por: currentUser.id }).select().single();
    if (r.error) { toast('Erro ao criar o grupo.', 'error'); return; }
    const linhas = [currentUser.id, ...sel].map(uid => ({ conversa_id: r.data.id, usuario_id: uid }));
    const { error } = await sb.from('chat_participantes').insert(linhas);
    if (error) {
        await sb.from('chat_conversas').delete().eq('id', r.data.id);
        toast('Erro ao adicionar os membros.', 'error');
        return;
    }
    await carregarChatConversas();
    fecharModal();
    abrirChatConversa(r.data.id);
    toast('Grupo criado. 👥');
}

function abrirChatInfoGrupo() {
    const c = chatConversas.find(x => x.id === chatAtivaId);
    if (!c || c.tipo !== 'grupo') return;
    const sou = c.criado_por === currentUser.id;
    const linhas = c.membros.map(id => {
        const u = wsMembers.find(m => m.id === id);
        const nome = u ? u.nome : 'Ex-membro';
        return `<div class="chat-pick" style="cursor:default">
            <div class="chat-av" style="background:${userColor(nome)}">${escH(initials(nome))}</div>
            <div style="flex:1;min-width:0"><div class="chat-it-name">${escH(nome)}${id === currentUser.id ? ' (você)' : ''}</div><div class="fhint" style="margin:0">${u ? '@' + escH(u.username || '') : ''}</div></div>
            ${id === c.criado_por ? '<span class="chat-tag">Criador</span>' : ''}
            ${sou && id !== currentUser.id ? `<button class="ib" title="Remover do grupo" onclick="removerChatMembro(${id})">✕</button>` : ''}
        </div>`;
    }).join('');
    const botoes = [{ cls: 'btn-s', label: 'Fechar', action: 'fecharModal()' }, { cls: 'btn-s', label: '✏️ Renomear', action: 'abrirChatRenomear()' }];
    if (sou) botoes.push({ cls: 'btn-s', label: '➕ Adicionar', action: 'abrirModalAddChatMembros()' });
    botoes.push({ cls: '', label: 'Sair do grupo', style: 'background:none;border:1px solid var(--danger);color:var(--danger)', action: 'sairDoChatGrupo()' });
    abrirModal(c.nome || 'Grupo', `<div class="fhint" style="margin-bottom:10px">${c.membros.length} membros</div>${linhas}`, botoes);
}

function abrirModalAddChatMembros() {
    const c = chatConversas.find(x => x.id === chatAtivaId);
    if (!c) return;
    const candidatos = wsMembers.filter(m => !c.membros.includes(m.id));
    const body = candidatos.length
        ? `<div class="fl">Membros <span class="fhint" id="chat-sel-cont">(0 selecionados)</span></div>
           <input class="fi" placeholder="Buscar pessoa..." style="margin:6px 0 10px" oninput="filtrarChatPessoas(this.value)">
           <div id="chat-pessoas">${candidatos.map(m => chatPessoaItem(m, true)).join('')}</div>`
        : '<div class="fhint">Todos os membros do workspace já estão neste grupo.</div>';
    const botoes = [{ cls: 'btn-s', label: 'Voltar', action: 'abrirChatInfoGrupo()' }];
    if (candidatos.length) botoes.push({ cls: 'btn-p', label: 'Adicionar', action: 'adicionarChatMembros()' });
    abrirModal('Adicionar ao grupo', body, botoes);
}

async function adicionarChatMembros() {
    const sel = chatSelecionados();
    if (!sel.length) { toast('Selecione ao menos um membro.', 'warning'); return; }
    const { error } = await sb.from('chat_participantes').upsert(
        sel.map(uid => ({ conversa_id: chatAtivaId, usuario_id: uid })),
        { onConflict: 'conversa_id,usuario_id', ignoreDuplicates: true }
    );
    if (error) { toast('Erro ao adicionar membros.', 'error'); return; }
    await carregarChatConversas();
    renderChatCabecalho();
    abrirChatInfoGrupo();
    toast('Membros adicionados. ✅');
}

async function removerChatMembro(uid) {
    if (!confirm('Remover este membro do grupo?')) return;
    const { error } = await sb.from('chat_participantes').delete().eq('conversa_id', chatAtivaId).eq('usuario_id', uid);
    if (error) { toast('Erro ao remover o membro.', 'error'); return; }
    await carregarChatConversas();
    renderChatCabecalho();
    abrirChatInfoGrupo();
}

async function sairDoChatGrupo() {
    if (!confirm('Sair deste grupo?')) return;
    const id = chatAtivaId;
    const c = chatConversas.find(x => x.id === id);
    const { error } = await sb.from('chat_participantes').delete().eq('conversa_id', id).eq('usuario_id', currentUser.id);
    if (error) { toast('Erro ao sair do grupo.', 'error'); return; }
    if (c && c.membros.length <= 1) await sb.from('chat_conversas').delete().eq('id', id);
    fecharModal();
    fecharChatConversa();
    await carregarChatConversas();
    renderChatLista();
    toast('Você saiu do grupo.');
}

function chatPartes(conteudo) {
    const refs = [];
    const texto = String(conteudo || '').replace(CHAT_REF_RE, (_, tipo, v) => { refs.push({ tipo, v }); return ''; }).replace(/\n{3,}/g, '\n\n').trim();
    return { texto, refs };
}
function chatAnexoInfo(v) {
    const [path, nome, bytes] = String(v).split('|');
    const ok = !!path && !path.includes('..') && path.startsWith(String(currentWorkspace.id) + '/chat/') && /^[\w.\-\/]+$/.test(path);
    return { path, nome: (nome || '').trim() || 'arquivo', bytes: +bytes || 0, ok };
}
function chatPrevia(conteudo) {
    return String(conteudo || '').replace(CHAT_REF_RE, (_, tipo, v) => {
        if (tipo === 'etapa') return ' 📋 ' + (findEtapa(+v)?.nome || 'Etapa') + ' ';
        if (tipo === 'arquivo') return ' 📎 ' + (chatArq.get(+v)?.nome || 'Anexo') + ' ';
        return ' 📎 ' + chatAnexoInfo(v).nome + ' ';
    }).replace(/\s+/g, ' ').trim();
}
async function chatPrepararRefs(lista) {
    const ids = new Set();
    (lista || []).forEach(m => { String(m.conteudo || '').replace(CHAT_REF_RE, (_, tipo, v) => { if (tipo === 'arquivo' && !chatArq.has(+v)) ids.add(+v); return ''; }); });
    if (!ids.size) return;
    const { data } = await sb.from('arquivos').select('id, nome, path, tamanho, visibilidade, criado_por').eq('workspace_id', currentWorkspace.id).in('id', [...ids]);
    (data || []).forEach(f => chatArq.set(f.id, f));
    ids.forEach(id => { if (!chatArq.has(id)) chatArq.set(id, null); });
}

function chatCartaoIndisponivel(icone, titulo, sub) {
    return `<div class="chat-card off"><div class="cc-ic">${icone}</div><div class="cc-b"><div class="cc-t">${titulo}</div><div class="cc-s">${sub}</div></div></div>`;
}

function chatCartaoEtapa(id) {
    const ctx = findEtapaCtx(id);
    if (!ctx) return chatCartaoIndisponivel('📋', 'Etapa indisponível', 'Foi excluída ou você não tem acesso.');
    const { p, s, e } = ctx;
    const cor = etapaVencida(e) ? 'late' : e.status === 'Concluído' ? 's-done' : e.status === 'Em andamento' ? 's-doing' : '';
    const us = etapaRespIds(e).map(i => wsMembers.find(u => u.id === i)).filter(Boolean);
    return `<div class="chat-card ct-etapa ${cor}">
        <div class="cc-head" role="button" tabindex="0" title="Abrir a etapa no projeto" onclick="irParaEtapa(${e.id})" onkeydown="if(event.key==='Enter')irParaEtapa(${e.id})">
            <div class="cc-ic">📋</div>
            <div class="cc-b"><div class="cc-t">${escH(e.nome)}</div><div class="cc-s">📁 ${escH(p.nome)} › ${s ? '🗂 ' + escH(s.nome) : '🔹 Etapa solta'}</div></div>
        </div>
        <div class="cc-ctl">
            <select class="mini st" title="Alterar o status" aria-label="Status de ${escH(e.nome)}" onchange="updateEtapaStatus(${e.id}, this.value)">${STATUS.map(x => `<option ${e.status === x ? 'selected' : ''}>${x}</option>`).join('')}</select>
            <select class="mini" title="Alterar a prioridade" aria-label="Prioridade de ${escH(e.nome)}" onchange="updateEtapaPrio(${e.id}, this.value)">${[0, 1, 2, 3, 4].map(v => `<option value="${v}" ${(e.prioridade ?? 0) === v ? 'selected' : ''}>P${v}</option>`).join('')}</select>
            ${e.prazo ? `<span class="badge ${prazoClass(e.prazo, e.status)}">${prazoLabel(e.prazo, e.status)}</span>` : ''}
            <span class="avs">${us.slice(0, 3).map(avatar).join('')}</span>
            ${currentUserCanEdit ? `<button type="button" class="ib cc-edit" title="Editar etapa" aria-label="Editar a etapa ${escH(e.nome)}" onclick="editarEtapa(${e.id})">✏️</button>` : ''}
        </div>
    </div>`;
}

function chatCartaoArquivo(id) {
    const f = chatArq.get(id);
    if (f === null) return chatCartaoIndisponivel('📎', 'Anexo indisponível', 'Foi excluído ou não existe neste workspace.');
    if (f && !anxVisivel(f)) return chatCartaoIndisponivel('🔒', 'Anexo privado', 'Só quem enviou o arquivo consegue abri-lo.');
    if (f && isImage(f.nome)) {
        return `<div class="chat-card ct-img" role="button" tabindex="0" title="${escH(f.nome)}${f.tamanho ? ' · ' + fmtBytes(f.tamanho) : ''}" onclick="chatAbrirArquivo(${id})" onkeydown="if(event.key==='Enter')chatAbrirArquivo(${id})"><img class="cc-img" src="${escH(anxUrl(f))}" alt="${escH(f.nome)}" loading="lazy"></div>`;
    }
    return `<div class="chat-card ct-arq" role="button" tabindex="0" title="Abrir o anexo" onclick="chatAbrirArquivo(${id})" onkeydown="if(event.key==='Enter')chatAbrirArquivo(${id})">
        <div class="cc-ic">${f ? fileIcon(f.nome) : '📎'}</div>
        <div class="cc-b"><div class="cc-t">${escH(f ? f.nome : 'Anexo')}</div><div class="cc-s">Anexo do workspace${f && f.tamanho ? ' · ' + fmtBytes(f.tamanho) : ''}</div></div>
    </div>`;
}

function chatCartaoAnexo(v) {
    const a = chatAnexoInfo(v);
    if (!a.ok) return chatCartaoIndisponivel('📎', 'Anexo inválido', 'O link deste arquivo não é reconhecido.');
    const url = sb.storage.from('workspace-files').getPublicUrl(a.path)?.data?.publicUrl || '';
    if (isImage(a.nome) && url) {
        return `<div class="chat-card ct-img" role="button" tabindex="0" title="${escH(a.nome)}${a.bytes ? ' · ' + fmtBytes(a.bytes) : ''}" data-path="${escH(a.path)}" data-nome="${escH(a.nome)}" onclick="chatAbrirAnexo(this)" onkeydown="if(event.key==='Enter')chatAbrirAnexo(this)"><img class="cc-img" src="${escH(url)}" alt="${escH(a.nome)}" loading="lazy"></div>`;
    }
    return `<div class="chat-card ct-arq" role="button" tabindex="0" title="Abrir o arquivo" data-path="${escH(a.path)}" data-nome="${escH(a.nome)}" onclick="chatAbrirAnexo(this)" onkeydown="if(event.key==='Enter')chatAbrirAnexo(this)">
        <div class="cc-ic">${fileIcon(a.nome)}</div>
        <div class="cc-b"><div class="cc-t">${escH(a.nome)}</div><div class="cc-s">Arquivo enviado no chat${a.bytes ? ' · ' + fmtBytes(a.bytes) : ''}</div></div>
    </div>`;
}

function chatRefEImagem(r) {
    if (r.tipo === 'anexo') { const a = chatAnexoInfo(r.v); return a.ok && isImage(a.nome); }
    if (r.tipo === 'arquivo') { const f = chatArq.get(+r.v); return !!f && anxVisivel(f) && isImage(f.nome); }
    return false;
}
function chatBolha(m) {
    const { texto, refs } = chatPartes(m.conteudo);
    const cartoes = refs.map(r => r.tipo === 'etapa' ? chatCartaoEtapa(+r.v) : r.tipo === 'arquivo' ? chatCartaoArquivo(+r.v) : chatCartaoAnexo(r.v)).join('');
    if (!cartoes) return `<div class="chat-bubble">${escH(m.conteudo)}</div>`;
    const soImg = !texto && refs.length > 0 && refs.every(chatRefEImagem);
    return `<div class="chat-bubble has-cards${soImg ? ' only-img' : ''}">${texto ? `<div class="chat-txt">${escH(texto)}</div>` : ''}<div class="chat-cards">${cartoes}</div></div>`;
}
function chatAbrirUrl(url, nome) {
    const tipo = tipoVisualizador(nome);
    if (tipo) abrirVisualizador(url, nome, tipo); else window.open(url, '_blank', 'noopener');
}
async function chatAbrirArquivo(id) {
    if (chatArq.get(id) === undefined) await chatPrepararRefs([{ conteudo: `[[arquivo:${id}]]` }]);
    const f = chatArq.get(id);
    if (!f || !anxVisivel(f)) { toast('Anexo indisponível.', 'warning'); return; }
    chatAbrirUrl(anxUrl(f), f.nome);
}
function chatAbrirAnexo(el) {
    const a = chatAnexoInfo(el.dataset.path + '|' + el.dataset.nome);
    if (!a.ok) { toast('Anexo inválido.', 'warning'); return; }
    chatAbrirUrl(sb.storage.from('workspace-files').getPublicUrl(a.path).data.publicUrl, a.nome);
}

function chatBotaoEnviar(ocupado) {
    const b = document.getElementById('chat-send');
    if (!b) return;
    b.disabled = ocupado;
    b.textContent = ocupado ? 'Enviando…' : 'Enviar';
}
async function chatUpload(file, conversaId) {
    const seguro = file.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w.\-]+/g, '_').slice(-80);
    const path = `${currentWorkspace.id}/chat/${conversaId}/${Date.now()}-${seguro}`;
    const { error } = await sb.storage.from('workspace-files').upload(path, file);
    if (error) throw new Error(`${file.name}: ${error.message}`);
    const nome = file.name.replace(/[|\[\]\n\r]/g, '_').slice(0, 120);
    return `[[anexo:${path}|${nome}|${file.size}]]`;
}
function chatRenderBandeja() {
    const el = document.getElementById('chat-tray');
    if (!el) return;
    el.classList.toggle('hidden', !chatRasc.length);
    el.innerHTML = chatRasc.map((it, i) => {
        const rotulo = it.tipo === 'etapa' ? '📋 ' + (findEtapa(it.id)?.nome || 'Etapa')
            : it.tipo === 'arquivo' ? fileIcon(chatArq.get(it.id)?.nome || '') + ' ' + (chatArq.get(it.id)?.nome || 'Anexo')
            : fileIcon(it.file.name) + ' ' + it.file.name + (it.file.size ? ' (' + fmtBytes(it.file.size) + ')' : '');
        return `<span class="chat-tchip ${it.tipo === 'upload' ? 'up' : ''}" title="${escH(rotulo)}"><span class="n">${escH(rotulo)}</span><button type="button" aria-label="Remover" onclick="chatRemoverRef(${i})">×</button></span>`;
    }).join('');
}
function chatRemoverRef(i) { chatRasc.splice(i, 1); chatRenderBandeja(); }
function chatAddRef(tipo, id) {
    if (chatRasc.length >= CHAT_MAX_ITENS) { toast('Máximo de 10 itens por mensagem.', 'warning'); return; }
    if (chatRasc.some(i => i.tipo === tipo && i.id === id)) { fecharModal(); return; }
    if (tipo === 'arquivo' && chatArq.get(id)?.visibilidade === 'privado') toast('Este arquivo é privado: só você conseguirá abri-lo.', 'warning');
    chatRasc.push({ tipo, id });
    fecharModal();
    chatRenderBandeja();
    document.getElementById('chat-input')?.focus();
}
function chatAddArquivos(lista) {
    if (!chatAtivaId) return;
    let novo = false;
    Array.from(lista || []).forEach(f => {
        if (!f) return;
        if (f.size > CHAT_MAX_BYTES) { toast(`"${f.name}" passa de 25 MB.`, 'warning'); return; }
        if (chatRasc.length >= CHAT_MAX_ITENS) { toast('Máximo de 10 itens por mensagem.', 'warning'); return; }
        if (chatRasc.some(i => i.tipo === 'upload' && i.file.name === f.name && i.file.size === f.size)) return;
        chatRasc.push({ tipo: 'upload', file: f });
        novo = true;
    });
    if (novo) { chatRenderBandeja(); document.getElementById('chat-input')?.focus(); }
}
const chatTemArquivos = ev => Array.from(ev.dataTransfer?.types || []).includes('Files');
function chatDragOver(ev) {
    if (!chatTemArquivos(ev)) return;
    ev.preventDefault();
    ev.currentTarget.classList.add('over');
}
function chatDragLeave(ev) {
    if (!ev.currentTarget.contains(ev.relatedTarget)) ev.currentTarget.classList.remove('over');
}
function chatDrop(ev) {
    if (!chatTemArquivos(ev)) return;
    ev.preventDefault();
    ev.currentTarget.classList.remove('over');
    chatAddArquivos(dtFiles(ev.dataTransfer));
}
function chatColar(ev) {
    const files = Array.from(ev.clipboardData?.files || []);
    if (!files.length) return;
    ev.preventDefault();
    chatAddArquivos(files);
}

function chatEtapasLista() {
    const out = [];
    wsProjetos.forEach(p => {
        (p.sessoes || []).forEach(s => (s.etapas || []).forEach(e => out.push({ e, p, s })));
        (p.soltas || []).forEach(e => out.push({ e, p, s: null }));
    });
    return out;
}
function chatAbrirPickerEtapa() {
    if (!chatAtivaId) return;
    abrirModal('📋 Referenciar etapa', `
        <input class="fi" id="chat-pe-busca" placeholder="Buscar etapa, atividade ou projeto..." oninput="chatPickerEtapaFiltrar()" style="margin-bottom:10px">
        <div class="chat-pk-lista" id="chat-pe-lista"></div>
    `, [{ label: 'Fechar', cls: 'btn-s', action: 'fecharModal()' }]);
    chatPickerEtapaFiltrar();
    setTimeout(() => document.getElementById('chat-pe-busca')?.focus(), 50);
}
function chatPickerEtapaFiltrar() {
    const el = document.getElementById('chat-pe-lista');
    if (!el) return;
    const t = (document.getElementById('chat-pe-busca')?.value || '').trim().toLowerCase();
    const itens = chatEtapasLista()
        .filter(({ e, p, s }) => !t || e.nome.toLowerCase().includes(t) || p.nome.toLowerCase().includes(t) || (s && s.nome.toLowerCase().includes(t)))
        .sort((a, b) => (a.e.status === 'Concluído') - (b.e.status === 'Concluído') || a.p.nome.localeCompare(b.p.nome, 'pt-BR') || a.e.nome.localeCompare(b.e.nome, 'pt-BR'))
        .slice(0, 80);
    el.innerHTML = itens.length ? itens.map(({ e, p, s }) => {
        const badge = e.status === 'Concluído' ? 'b-green' : e.status === 'Em andamento' ? 'b-amber' : 'b-gray';
        return `<div class="chat-pk" role="button" tabindex="0" onclick="chatAddRef('etapa',${e.id})" onkeydown="if(event.key==='Enter')chatAddRef('etapa',${e.id})">
            <span class="cc-ic">📋</span>
            <div class="cc-b"><div class="cc-t">${escH(e.nome)}</div><div class="cc-s">📁 ${escH(p.nome)} › ${s ? '🗂 ' + escH(s.nome) : '🔹 Etapa solta'}</div></div>
            <span class="badge ${badge}">${e.status}</span>
        </div>`;
    }).join('') : '<div class="chat-list-vazio">Nenhuma etapa encontrada.</div>';
}
async function chatAbrirPickerArquivo() {
    if (!chatAtivaId) return;
    abrirModal('🗂 Referenciar anexo', `
        <input class="fi" id="chat-pa-busca" placeholder="Buscar arquivo ou projeto..." oninput="chatPickerArquivoFiltrar()" style="margin-bottom:10px">
        <div class="chat-pk-lista" id="chat-pa-lista"><div class="loading-c"><div class="spinner"></div></div></div>
    `, [{ label: 'Fechar', cls: 'btn-s', action: 'fecharModal()' }]);
    chatPkArq = null;
    const { data, error } = await sb.from('arquivos').select('id, nome, path, tamanho, visibilidade, criado_por, projeto_id')
        .eq('workspace_id', currentWorkspace.id).order('created_at', { ascending: false }).limit(300);
    const el = document.getElementById('chat-pa-lista');
    if (!el) return;
    if (error) { el.innerHTML = `<div class="chat-list-vazio">Erro ao carregar os anexos: ${escH(error.message)}</div>`; return; }
    chatPkArq = (data || []).filter(anxVisivel);
    chatPkArq.forEach(f => chatArq.set(f.id, f));
    chatPickerArquivoFiltrar();
    document.getElementById('chat-pa-busca')?.focus();
}
function chatPickerArquivoFiltrar() {
    const el = document.getElementById('chat-pa-lista');
    if (!el || chatPkArq === null) return;
    const t = (document.getElementById('chat-pa-busca')?.value || '').trim().toLowerCase();
    const nomeProj = f => wsProjetos.find(p => p.id === f.projeto_id)?.nome || '';
    const itens = chatPkArq.filter(f => !t || f.nome.toLowerCase().includes(t) || nomeProj(f).toLowerCase().includes(t)).slice(0, 80);
    el.innerHTML = itens.length ? itens.map(f => `<div class="chat-pk" role="button" tabindex="0" onclick="chatAddRef('arquivo',${f.id})" onkeydown="if(event.key==='Enter')chatAddRef('arquivo',${f.id})">
        <span class="cc-ic">${fileIcon(f.nome)}</span>
        <div class="cc-b"><div class="cc-t">${escH(f.nome)}</div><div class="cc-s">${nomeProj(f) ? '📁 ' + escH(nomeProj(f)) + ' · ' : ''}${fmtBytes(f.tamanho)}</div></div>
        ${f.visibilidade === 'privado' ? '<span class="badge b-rose">🔒 Privado</span>' : ''}
    </div>`).join('') : '<div class="chat-list-vazio">Nenhum anexo encontrado.</div>';
}
window.addEventListener('flowdesk:etapa-atualizada', () => {
    if (chatTabAberta() && chatAtivaId) renderChatMensagens(false);
    if (chatMidiaAba === 'etapa' && document.getElementById('chat-midia-corpo')) chatRenderMidia('etapa');
});
window.addEventListener('fd:projetos', () => { if (chatTabAberta() && chatAtivaId) renderChatMensagens(false); });

const chatPinsChave = id => `fd-chat-pins-${currentUser.id}-${id}`;
const chatMsgFixada = mid => chatMsgs.find(m => m.id === mid) || chatFixMsgs.get(mid) || null;
function chatFixadasValidas() {
    return chatFixadas.map(x => ({ x, m: chatMsgFixada(x.mensagem_id) })).filter(i => i.m);
}
async function chatCarregarFixadas(id) {
    let lista = [];
    if (chatPinsOk !== false) {
        const { data, error } = await sb.from('chat_fixadas').select('mensagem_id, fixado_por, created_at').eq('conversa_id', id).order('created_at', { ascending: false });
        if (error) {
            chatPinsOk = false;
            toast('Mensagens fixadas ficam só neste navegador. Rode o SQL migracao_flowdesk.sql para compartilhar com o grupo.', 'warning');
        } else { chatPinsOk = true; lista = data || []; }
    }
    if (chatPinsOk === false) {
        try { lista = JSON.parse(localStorage.getItem(chatPinsChave(id)) || '[]').map(mid => ({ mensagem_id: mid, fixado_por: currentUser.id })); }
        catch (e) { lista = []; }
    }
    if (chatAtivaId !== id) return;
    chatFixadas = lista;
    const faltam = lista.map(x => x.mensagem_id).filter(mid => !chatMsgs.some(m => m.id === mid) && !chatFixMsgs.has(mid));
    if (faltam.length) {
        const { data } = await sb.from('chat_mensagens').select('*').in('id', faltam);
        (data || []).forEach(m => chatFixMsgs.set(m.id, m));
        await chatPrepararRefs(data || []);
        if (chatAtivaId !== id) return;
    }
    chatRenderPinbar();
    renderChatMensagens(false);
}
async function chatFixar(mid) {
    if (!chatAtivaId) return;
    const id = chatAtivaId;
    const ja = chatFixadas.some(x => x.mensagem_id === mid);
    if (!ja && chatFixadas.length >= CHAT_MAX_FIXADAS) { toast(`Máximo de ${CHAT_MAX_FIXADAS} mensagens fixadas. Desafixe uma antes.`, 'warning'); return; }
    if (chatPinsOk === false) {
        const ids = ja ? chatFixadas.filter(x => x.mensagem_id !== mid).map(x => x.mensagem_id) : [mid, ...chatFixadas.map(x => x.mensagem_id)];
        localStorage.setItem(chatPinsChave(id), JSON.stringify(ids));
    } else {
        const { error } = ja
            ? await sb.from('chat_fixadas').delete().eq('conversa_id', id).eq('mensagem_id', mid)
            : await sb.from('chat_fixadas').insert({ conversa_id: id, mensagem_id: mid, fixado_por: currentUser.id });
        if (error) { toast('Não foi possível ' + (ja ? 'desafixar' : 'fixar') + ': ' + error.message, 'error'); return; }
    }
    chatPinIdx = 0;
    await chatCarregarFixadas(id);
    toast(ja ? 'Mensagem desafixada.' : 'Mensagem fixada. 📌');
}
function chatRenderPinbar() {
    const el = document.getElementById('chat-pinbar');
    if (!el) return;
    const lista = chatFixadasValidas();
    el.classList.toggle('hidden', !lista.length);
    if (!lista.length) { el.innerHTML = ''; return; }
    if (chatPinIdx >= lista.length) chatPinIdx = 0;
    const { m } = lista[chatPinIdx];
    const nome = m.usuario_id === currentUser.id ? 'Você' : chatNomeUsuario(m.usuario_id);
    el.innerHTML = `<span class="chat-pin-ic">📌</span>
        <div class="chat-pin-b" role="button" tabindex="0" title="Ir para a mensagem" onclick="chatIrPinada()" onkeydown="if(event.key==='Enter')chatIrPinada()">
            <div class="chat-pin-t">Mensagem fixada${lista.length > 1 ? ` · ${chatPinIdx + 1}/${lista.length}` : ''}</div>
            <div class="chat-pin-m"><b>${escH(nome)}:</b> ${escH(chatPrevia(m.conteudo).slice(0, 110) || 'Mensagem')}</div>
        </div>
        ${lista.length > 1 ? `<button type="button" class="ib" title="Ver todas as mensagens fixadas" aria-label="Ver todas as mensagens fixadas" onclick="chatAbrirFixadas()">☰</button>` : ''}
        <button type="button" class="ib" title="Desafixar" aria-label="Desafixar mensagem" onclick="chatFixar(${m.id})">✕</button>`;
}
function chatIrParaMensagem(mid) {
    const el = document.querySelector(`#chat-msgs [data-msg="${mid}"]`);
    if (!el) { toast('Essa mensagem é mais antiga que o trecho carregado. Veja o texto na lista de fixadas.', 'warning'); chatAbrirFixadas(); return; }
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('flash');
    setTimeout(() => el.classList.remove('flash'), 2000);
}
function chatIrPinada() {
    const lista = chatFixadasValidas();
    if (!lista.length) return;
    chatIrParaMensagem(lista[chatPinIdx % lista.length].m.id);
    chatPinIdx = (chatPinIdx + 1) % lista.length;
    chatRenderPinbar();
}
function chatAbrirFixadas() {
    const lista = chatFixadasValidas();
    abrirModal('📌 Mensagens fixadas', lista.length ? lista.map(({ m }) => {
        const nome = m.usuario_id === currentUser.id ? 'Você' : chatNomeUsuario(m.usuario_id);
        return `<div class="chat-fx">
            <div class="chat-fx-h"><b>${escH(nome)}</b><span>${escH(chatDiaRotulo(m.created_at))} · ${chatHora(m.created_at)}</span></div>
            <div class="chat-fx-t">${escH(chatPrevia(m.conteudo).slice(0, 260) || 'Mensagem')}</div>
            <div class="chat-fx-a"><button type="button" class="btn btn-s btn-sm" onclick="fecharModal();chatIrParaMensagem(${m.id})">Ir para a mensagem</button><button type="button" class="btn btn-s btn-sm" onclick="fecharModal();chatFixar(${m.id})">Desafixar</button></div>
        </div>`;
    }).join('') : '<div class="chat-list-vazio">Nenhuma mensagem fixada.</div>', [{ label: 'Fechar', cls: 'btn-s', action: 'fecharModal()' }]);
}
setInterval(() => { if (chatTabAberta() && chatAtivaId) chatCarregarFixadas(chatAtivaId); }, 20000);

function abrirChatRenomear() {
    const c = chatConversas.find(x => x.id === chatAtivaId);
    if (!c || c.tipo !== 'grupo') return;
    abrirModal('✏️ Nome do grupo', `<div class="fg"><label class="fl" for="chat-novo-nome">Nome do grupo</label><input id="chat-novo-nome" class="fi" maxlength="60" value="${escH(c.nome || '')}" onkeydown="if(event.key==='Enter')salvarChatNome()"></div>`, [
        { label: 'Salvar', cls: 'btn-p', action: 'salvarChatNome()' },
        { label: 'Cancelar', cls: 'btn-s', action: 'fecharModal()' }
    ]);
    setTimeout(() => { const i = document.getElementById('chat-novo-nome'); if (i) { i.focus(); i.select(); } }, 50);
}
async function salvarChatNome() {
    const nome = document.getElementById('chat-novo-nome')?.value?.trim();
    if (!nome) { toast('Informe o nome do grupo.', 'warning'); return; }
    const { error } = await updateChecado('chat_conversas', { nome }, chatAtivaId);
    if (error) { toast('Não foi possível renomear: ' + error.message, 'error'); return; }
    const c = chatConversas.find(x => x.id === chatAtivaId);
    if (c) c.nome = nome;
    renderChatCabecalho();
    renderChatLista();
    fecharModal();
    toast('Nome do grupo atualizado. ✅');
    carregarChatConversas();
}

async function chatColetarMidia(id) {
    let msgs;
    const r = await sb.from('chat_mensagens').select('id, usuario_id, conteudo, created_at').eq('conversa_id', id)
        .or('conteudo.ilike.%[[anexo:%,conteudo.ilike.%[[arquivo:%,conteudo.ilike.%[[etapa:%').order('created_at', { ascending: false }).limit(1000);
    msgs = r.error ? chatMsgs.filter(m => /\[\[(etapa|arquivo|anexo):/.test(m.conteudo)) : (r.data || []);
    await chatPrepararRefs(msgs);
    const itens = [], vistos = new Set();
    msgs.forEach(m => chatPartes(m.conteudo).refs.forEach(ref => {
        let it = null;
        if (ref.tipo === 'etapa') it = { tipo: 'etapa', id: +ref.v, chave: 'e' + ref.v };
        else if (ref.tipo === 'arquivo') {
            const f = chatArq.get(+ref.v);
            if (f && anxVisivel(f)) it = { nome: f.nome, url: anxUrl(f), bytes: f.tamanho || 0, chave: 'a' + f.id };
        } else {
            const a = chatAnexoInfo(ref.v);
            if (a.ok) it = { nome: a.nome, url: sb.storage.from('workspace-files').getPublicUrl(a.path).data.publicUrl, bytes: a.bytes, chave: 'u' + a.path };
        }
        if (!it || vistos.has(it.chave)) return;
        vistos.add(it.chave);
        if (!it.tipo) it.tipo = ['image', 'video'].includes(tipoVisualizador(it.nome)) ? 'midia' : 'arquivo';
        it.uid = m.usuario_id; it.data = m.created_at;
        itens.push(it);
    }));
    return itens;
}
async function abrirChatMidia(aba) {
    if (!chatAtivaId) return;
    const id = chatAtivaId;
    abrirModal('🖼 Mídia, arquivos e etapas', `<div class="chat-midia-barra"><div class="chat-tabs" id="chat-midia-tabs"></div><div id="chat-midia-filtro"></div></div><div id="chat-midia-corpo"><div class="loading-c"><div class="spinner"></div></div></div>`, [{ label: 'Fechar', cls: 'btn-s', action: 'fecharModal()' }]);
    document.querySelector('#modal-ov .modal-box')?.classList.add('modal-grande');
    chatMidia = await chatColetarMidia(id);
    if (chatAtivaId !== id || !document.getElementById('chat-midia-corpo')) return;
    chatRenderMidia(aba || 'midia');
}

const CHAT_FILTROS_ETAPA = [['todas', 'Todas'], ['abertas', 'Em aberto'], ['concluidas', 'Concluídas'], ['nao', 'Não iniciadas'], ['andamento', 'Em andamento']];
function chatEtapaCorresponde(id, filtro) {
    if (filtro === 'todas') return true;
    const e = findEtapa(id);
    if (!e) return false;
    if (filtro === 'abertas') return e.status !== 'Concluído';
    if (filtro === 'concluidas') return e.status === 'Concluído';
    if (filtro === 'nao') return e.status === 'Não iniciado';
    if (filtro === 'andamento') return e.status === 'Em andamento';
    return true;
}
function chatFiltrarEtapas(v) { chatMidiaFiltroEtapa = v; chatRenderMidia('etapa'); }
function chatRenderMidia(aba) {
    const tabs = document.getElementById('chat-midia-tabs'), corpo = document.getElementById('chat-midia-corpo'), filtro = document.getElementById('chat-midia-filtro');
    if (!tabs || !corpo) return;
    chatMidiaAba = aba;
    const por = t => chatMidia.map((it, i) => ({ it, i })).filter(x => x.it.tipo === t);
    const defs = [['midia', 'Mídia'], ['arquivo', 'Arquivos'], ['etapa', 'Etapas']];
    tabs.innerHTML = defs.map(([k, rot]) => `<button type="button" class="chat-tab ${aba === k ? 'on' : ''}" onclick="chatRenderMidia('${k}')">${rot} <span>${por(k).length}</span></button>`).join('');
    if (filtro) {
        filtro.innerHTML = aba === 'etapa' && por('etapa').length
            ? `<label class="chat-filtro"><span>Status</span><select class="fsel" aria-label="Filtrar as etapas por status" onchange="chatFiltrarEtapas(this.value)">${CHAT_FILTROS_ETAPA.map(([k, r]) => `<option value="${k}" ${chatMidiaFiltroEtapa === k ? 'selected' : ''}>${r}</option>`).join('')}</select></label>`
            : '';
    }
    const lista = por(aba);
    if (!lista.length) { corpo.innerHTML = `<div class="chat-list-vazio">${aba === 'midia' ? 'Nenhuma foto ou vídeo nesta conversa.' : aba === 'arquivo' ? 'Nenhum arquivo nesta conversa.' : 'Nenhuma etapa referenciada nesta conversa.'}</div>`; return; }
    const quem = it => it.uid === currentUser.id ? 'Você' : chatNomeUsuario(it.uid);
    if (aba === 'etapa') {
        const vis = lista.filter(({ it }) => chatEtapaCorresponde(it.id, chatMidiaFiltroEtapa));
        const rotulo = (CHAT_FILTROS_ETAPA.find(([k]) => k === chatMidiaFiltroEtapa) || [])[1] || '';
        corpo.innerHTML = vis.length
            ? `<div class="chat-midia-cont">Mostrando ${vis.length} de ${lista.length} ${lista.length === 1 ? 'etapa' : 'etapas'}</div><div class="chat-cards grande">${vis.map(({ it }) => chatCartaoEtapa(it.id)).join('')}</div>`
            : `<div class="chat-list-vazio">Nenhuma etapa encontrada com o filtro “${escH(rotulo)}”.</div>`;
        return;
    }
    if (aba === 'arquivo') {
        corpo.innerHTML = lista.map(({ it, i }) => `<div class="chat-pk" role="button" tabindex="0" onclick="chatMidiaAbrir(${i})" onkeydown="if(event.key==='Enter')chatMidiaAbrir(${i})">
            <span class="cc-ic">${fileIcon(it.nome)}</span>
            <div class="cc-b"><div class="cc-t">${escH(it.nome)}</div><div class="cc-s">${quem(it)} · ${new Date(it.data).toLocaleDateString('pt-BR')}${it.bytes ? ' · ' + fmtBytes(it.bytes) : ''}</div></div>
        </div>`).join('');
        return;
    }
    let html = '', mesAnt = '';
    lista.forEach(({ it, i }) => {
        const mes = new Date(it.data).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
        if (mes !== mesAnt) { html += `${mesAnt ? '</div>' : ''}<div class="chat-mes">${escH(mes)}</div><div class="chat-grade">`; mesAnt = mes; }
        const video = tipoVisualizador(it.nome) === 'video';
        html += `<button type="button" class="chat-th" title="${escH(it.nome)} · ${escH(quem(it))}" onclick="chatMidiaAbrir(${i})">${video ? `<span class="chat-th-v">🎬<small>${escH(it.nome)}</small></span>` : `<img src="${escH(it.url)}" alt="${escH(it.nome)}" loading="lazy">`}</button>`;
    });
    corpo.innerHTML = html + '</div>';
}
function chatMidiaAbrir(i) {
    const it = chatMidia[i];
    if (it) chatAbrirUrl(it.url, it.nome);
}

function chatMontarInterface() {
    document.getElementById('nav-contribuidores').insertAdjacentHTML('afterend', CHAT_NAV_HTML);
    document.getElementById('tab-logs').insertAdjacentHTML('beforebegin', CHAT_TAB_HTML);
}

const chatSwitchTabOriginal = switchTab;
switchTab = function (tab) {
    chatSwitchTabOriginal(tab);
    const ativo = tab === 'chat';
    document.getElementById('tab-chat').classList.toggle('active', ativo);
    document.getElementById('nav-chat').classList.toggle('active', ativo);
    if (ativo) { chatIndisponivel = false; renderChatLista(); chatTick(); }
};

const chatEntrarNoDashboardOriginal = entrarNoDashboard;
entrarNoDashboard = async function () {
    await chatEntrarNoDashboardOriginal.apply(this, arguments);
    iniciarChatBackground();
};

chatMontarInterface();