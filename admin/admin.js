/* Área do Admin (OdontoFlow) — protótipo navegável com dados fictícios */
(function () {
  'use strict';
  var O = window.OF, esc = O.esc, I = O.icon, brl = O.brl;
  var app = document.getElementById('app');

  /* ================= dados de demonstração ================= */
  var DENTS = [
    { id: 'hb', nome: 'Dra. Hemanuelly Brito', curto: 'Dra. Hemanuelly', esp: 'Clínica geral', cad: 'Cadeira 1', com: .35 },
    { id: 'rm', nome: 'Dr. Rafael Moura', curto: 'Dr. Rafael', esp: 'Ortodontia', cad: 'Cadeira 2', com: .40 },
    { id: 'ca', nome: 'Dra. Camila Arruda', curto: 'Dra. Camila', esp: 'Implantes e prótese', cad: 'Cadeira 3', com: .40 },
    { id: 'tp', nome: 'Dr. Thiago Peixoto', curto: 'Dr. Thiago', esp: 'Endodontia e odontopediatria', cad: 'Cadeira 4', com: .38 }
  ];
  var dent = function (id) { return DENTS.filter(function (d) { return d.id === id; })[0]; };
  var PACS = [
    { id: 1, nome: 'Mariana Costa Lima', idade: 34, tel: '(81) 98812-4412', conv: 'Particular', origem: 'Instagram', ult: -21, alertas: ['Alergia: dipirona'], saldo: 0, retorno: 160 },
    { id: 2, nome: 'João Pedro Albuquerque', idade: 9, tel: '(81) 99731-0045', conv: 'OdontoPrev', origem: 'Indicação', ult: -40, alertas: ['Menor: resp. Fernanda Albuquerque'], saldo: 0, retorno: 140 },
    { id: 3, nome: 'Severino Ramos da Silva', idade: 67, tel: '(81) 98420-7731', conv: 'Particular', origem: 'Google', ult: -6, alertas: ['Anticoagulante: varfarina', 'Diabetes tipo 2'], saldo: 1450, retorno: 30 },
    { id: 4, nome: 'Ana Beatriz Souza', idade: 28, tel: '(81) 99104-2210', conv: 'Amil Dental', origem: 'Site', ult: -200, alertas: [], saldo: 0, retorno: -20 },
    { id: 5, nome: 'Luciana Freitas Moura', idade: 41, tel: '(81) 98877-3301', conv: 'Particular', origem: 'Indicação', ult: -14, alertas: ['Gestante (22 semanas)'], saldo: 380, retorno: 60 },
    { id: 6, nome: 'Rafael Tenório Cavalcanti', idade: 52, tel: '(81) 99245-9018', conv: 'Bradesco Dental', origem: 'Google', ult: -3, alertas: ['Hipertenso'], saldo: 0, retorno: 90 },
    { id: 7, nome: 'Camila Ventura Rocha', idade: 23, tel: '(81) 98190-5527', conv: 'Particular', origem: 'Instagram', ult: -95, alertas: [], saldo: 0, retorno: 85 },
    { id: 8, nome: 'Paulo Henrique Nogueira', idade: 45, tel: '(81) 99653-1180', conv: 'SulAmérica Odonto', origem: 'Site', ult: -260, alertas: ['Fumante'], saldo: 920, retorno: -80 },
    { id: 9, nome: 'Beatriz Lins Carneiro', idade: 31, tel: '(81) 98034-6672', conv: 'Particular', origem: 'Indicação', ult: -9, alertas: [], saldo: 0, retorno: 170 },
    { id: 10, nome: 'Gabriel Moura Pessoa', idade: 16, tel: '(81) 99412-3398', conv: 'Unimed Odonto', origem: 'Indicação', ult: -30, alertas: ['Menor: resp. Cláudia Pessoa'], saldo: 0, retorno: 0 },
    { id: 11, nome: 'Helena Duarte Vasconcelos', idade: 59, tel: '(81) 98566-2040', conv: 'Particular', origem: 'Google', ult: -190, alertas: ['Alergia: látex'], saldo: 0, retorno: -10 },
    { id: 12, nome: 'Thiago Arcoverde Melo', idade: 38, tel: '(81) 99880-7764', conv: 'Particular', origem: 'Instagram', ult: -2, alertas: [], saldo: 2600, retorno: 120 }
  ];
  var pac = function (id) { return PACS.filter(function (p) { return p.id === +id; })[0]; };

  var HOURS = ['08:00', '08:40', '09:20', '10:00', '10:40', '11:20', '12:00', '14:00', '14:40', '15:20', '16:00', '16:40', '17:20', '18:00'];
  var AG = [
    { d: 'hb', h: '08:00', p: 6, proc: 'Restauração 25 (resina)', st: 'done' },
    { d: 'hb', h: '08:40', p: 9, proc: 'Limpeza e profilaxia', st: 'done' },
    { d: 'hb', h: '09:20', p: 3, proc: 'Avaliação · retorno', st: 'done' },
    { d: 'hb', h: '10:00', p: 5, proc: 'Restauração 14 (resina)', st: 'att' },
    { d: 'hb', h: '10:40', p: 1, proc: 'Restauração 36 (resina)', st: 'chk' },
    { d: 'hb', h: '11:20', p: 7, proc: 'Clareamento · sessão 1', st: 'pend', risk: 72, why: 'Faltou 2 das últimas 5 consultas · não respondeu ao lembrete de ontem · marcou há 41 dias' },
    { d: 'hb', h: '12:00', block: 'Almoço' },
    { d: 'hb', h: '14:00', p: 11, proc: 'Avaliação · nova paciente', st: 'conf' },
    { d: 'hb', h: '15:20', p: 4, proc: 'Limpeza e profilaxia', st: 'pend', risk: 58, why: 'Último atendimento há 200 dias · confirmou só 1 de 3 lembretes' },
    { d: 'hb', h: '16:40', p: 12, proc: 'Ajuste de prótese', st: 'conf' },
    { d: 'rm', h: '08:00', p: 10, proc: 'Manutenção aparelho fixo', st: 'done' },
    { d: 'rm', h: '08:40', p: 2, proc: 'Avaliação ortodôntica', st: 'miss' },
    { d: 'rm', h: '10:00', p: 9, proc: 'Documentação ortodôntica', st: 'att' },
    { d: 'rm', h: '11:20', p: 2, proc: 'Retorno ortodôntico (reagendado)', st: 'conf' },
    { d: 'rm', h: '12:00', block: 'Almoço' },
    { d: 'rm', h: '14:40', p: 10, proc: 'Manutenção aparelho fixo', st: 'conf' },
    { d: 'rm', h: '16:00', p: 8, proc: 'Avaliação ortodôntica', st: 'pend', risk: 81, why: 'Faltou 3 vezes no último ano · saldo em aberto de R$ 920 · sem confirmação' },
    { d: 'ca', h: '08:40', p: 3, proc: 'Cirurgia de implante 46', st: 'done' },
    { d: 'ca', h: '10:40', p: 6, proc: 'Moldagem para coroa', st: 'conf' },
    { d: 'ca', h: '12:00', block: 'Almoço' },
    { d: 'ca', h: '14:00', block: 'Bloqueio · curso' },
    { d: 'ca', h: '14:40', block: 'Bloqueio · curso' },
    { d: 'ca', h: '16:00', p: 12, proc: 'Prova de prótese', st: 'conf' },
    { d: 'tp', h: '08:00', p: 2, proc: 'Selante · odontopediatria', st: 'done' },
    { d: 'tp', h: '09:20', p: 5, proc: 'Canal 14 · sessão 2', st: 'done' },
    { d: 'tp', h: '10:40', p: 4, proc: 'Canal 26 · sessão 1', st: 'conf' },
    { d: 'tp', h: '12:00', block: 'Almoço' },
    { d: 'tp', h: '14:00', p: 10, proc: 'Urgência · dor', st: 'conf' },
    { d: 'tp', h: '17:20', p: 11, proc: 'Canal 36 · sessão 1', st: 'pend', risk: 34, why: 'Histórico bom · lembrete enviado hoje às 08:00, ainda sem resposta' }
  ];
  var ST = { done: ['Atendido', 'st-done', 'b-neutral'], att: ['Em atendimento', 'st-att', 'b-ai'], chk: ['Chegou (check-in)', 'st-chk', 'b-info'], conf: ['Confirmado', 'st-conf', 'b-ok'], pend: ['A confirmar', 'st-pend', 'b-warn'], miss: ['Faltou', 'st-miss', 'b-bad'] };

  var ORC = [
    { id: 1, p: 1, d: 'hb', t: 'Resina 36/46 + clareamento', v: 2480, col: 'apres', dias: 2 },
    { id: 2, p: 8, d: 'rm', t: 'Alinhadores (18 meses)', v: 9800, col: 'neg', dias: 9, ai: 'Paulo abriu o orçamento 4 vezes e perguntou sobre parcelas. Sugestão: oferecer 18x no boleto e uma consulta de simulação 3D.' },
    { id: 3, p: 11, d: 'ca', t: 'Implante 36 + coroa', v: 4200, col: 'neg', dias: 12, ai: 'Parado há 12 dias. Pacientes com perfil parecido aprovam mais quando recebem um vídeo explicando o procedimento.' },
    { id: 4, p: 4, d: 'tp', t: 'Canal 26 + restauração', v: 1350, col: 'apr', dias: 0 },
    { id: 5, p: 12, d: 'ca', t: 'Prótese protocolo superior', v: 18500, col: 'apr', dias: 0 },
    { id: 6, p: 7, d: 'hb', t: 'Facetas em resina (6 dentes)', v: 3600, col: 'apres', dias: 5 },
    { id: 7, p: 5, d: 'hb', t: 'Restaurações 14 e 15', v: 760, col: 'apr', dias: 0 },
    { id: 8, p: 9, d: 'rm', t: 'Aparelho autoligado', v: 5400, col: 'perd', dias: 30, motivo: 'Preço' },
    { id: 9, p: 6, d: 'ca', t: 'Coroa cerâmica 25', v: 1900, col: 'apres', dias: 1 }
  ];
  var COLS = [['apres', 'Apresentado'], ['neg', 'Em negociação'], ['apr', 'Aprovado'], ['perd', 'Perdido']];

  var REC = [
    { p: 3, desc: 'Implante 46 · parcela 2/6', venc: -4, v: 725, st: 'atraso', forma: 'Boleto' },
    { p: 8, desc: 'Avaliação + limpeza', venc: -18, v: 920, st: 'atraso', forma: 'Pix' },
    { p: 12, desc: 'Prótese protocolo · entrada', venc: 0, v: 2600, st: 'aberto', forma: 'Cartão 10x' },
    { p: 5, desc: 'Restaurações 14/15', venc: 2, v: 380, st: 'aberto', forma: 'Pix' },
    { p: 6, desc: 'Restauração 25', venc: 0, v: 340, st: 'pago', forma: 'Pix' },
    { p: 9, desc: 'Limpeza e profilaxia', venc: 0, v: 220, st: 'pago', forma: 'Cartão débito' },
    { p: 10, desc: 'Manutenção ortodôntica', venc: 0, v: 0, st: 'conv', forma: 'Unimed Odonto (guia TISS)' },
    { p: 3, desc: 'Implante 46 · parcela 3/6', venc: 26, v: 725, st: 'aberto', forma: 'Boleto' }
  ];
  var PAG = [
    { desc: 'Laboratório Dental Prime · 2 coroas', venc: 3, v: 980, cat: 'Laboratório' },
    { desc: 'Aluguel sala Boa Viagem', venc: 5, v: 6800, cat: 'Fixo' },
    { desc: 'Dental Cremer · materiais', venc: 8, v: 2140, cat: 'Materiais' },
    { desc: 'Folha de pagamento', venc: 7, v: 14200, cat: 'Pessoal' }
  ];

  var WA = [
    { id: 1, p: 7, last: 'Pode ser às 15h20 então?', min: 2, need: false, ai: true, tag: 'Remarcação', msgs: [
      ['in', 'Oi, tenho clareamento hoje 11h20 mas não vou conseguir sair do trabalho'], ['out', 'Oi, Camila! Sem problema. Posso remarcar para hoje às 15h20 ou amanhã às 08h40 com a Dra. Hemanuelly. Qual prefere?', 'Assistente IA'], ['in', 'Pode ser às 15h20 então?']], sug: 'Prontinho, Camila! Sua sessão de clareamento foi remarcada para hoje às 15h20 com a Dra. Hemanuelly. Lembre de evitar café e alimentos com corante nas 48h seguintes. 😊' },
    { id: 2, p: 3, last: 'Tá sangrando um pouco ainda onde fez o implante', min: 6, need: true, ai: false, tag: 'Clínico · urgente', msgs: [
      ['in', 'Bom dia. Tá sangrando um pouco ainda onde fez o implante'], ['out', 'Bom dia, Severino. Como é uma questão clínica, já avisei a Dra. Camila e a equipe vai te responder em instantes.', 'Assistente IA']], sug: 'Seu Severino, aqui é a Dra. Camila. Um pequeno sangramento nas primeiras 48h é esperado, ainda mais com a varfarina. Morda uma gaze limpa por 30 minutos sem trocar. Se não parar, me ligue no (81) 3000-0000 que te encaixo hoje.' },
    { id: 3, p: 4, last: 'Quanto fica a limpeza no Amil?', min: 18, need: false, ai: true, tag: 'Convênio', msgs: [
      ['in', 'Quanto fica a limpeza no Amil?'], ['out', 'Oi, Ana! Pelo Amil Dental a limpeza tem cobertura total no seu plano. Quer que eu confirme seu horário de hoje às 15h20?', 'Assistente IA']], sug: '' },
    { id: 4, p: 8, last: 'Vocês parcelam o alinhador em quantas vezes?', min: 44, need: true, ai: false, tag: 'Orçamento', msgs: [
      ['in', 'Vocês parcelam o alinhador em quantas vezes?']], sug: 'Oi, Paulo! O tratamento com alinhadores pode ser parcelado em até 18x no boleto ou 12x sem juros no cartão. Que tal agendar uma simulação 3D gratuita para ver o resultado antes de decidir?' },
    { id: 5, p: 9, last: '✔ Confirmado', min: 95, need: false, ai: true, tag: 'Confirmação', msgs: [
      ['out', 'Oi, Beatriz! Lembrete: documentação ortodôntica amanhã às 10h com o Dr. Rafael. Responda 1 para confirmar ou 2 para remarcar.', 'Automação'], ['in', '1'], ['out', '✔ Confirmado! Até amanhã.', 'Automação']], sug: '' }
  ];

  var AUD = [
    ['10:12', 'Dra. Hemanuelly Brito', 'Abriu prontuário', 'Luciana Freitas Moura'],
    ['10:05', 'Recepção · Juliana', 'Check-in', 'Mariana Costa Lima'],
    ['09:58', 'Dra. Hemanuelly Brito', 'Assinou evolução', 'Severino Ramos da Silva'],
    ['09:41', 'Dr. Thiago Peixoto', 'Abriu prontuário', 'Luciana Freitas Moura'],
    ['09:10', 'Gestor · Fernando', 'Exportou relatório financeiro', '—'],
    ['08:02', 'Sistema', 'Backup diário concluído', '—']
  ];

  /* estado (persistido no navegador para a demonstração) */
  var S = O.store.get('of_adm', null) || { logged: false, role: 'gestor', odo: {}, evo: {}, orc: null, waAuto: true };
  if (!S.orc) S.orc = ORC.map(function (o) { return { id: o.id, col: o.col }; });
  var save = function () { O.store.set('of_adm', S); };
  var ROLES = {
    gestor: { nome: 'Fernando Augusto', cargo: 'Gestor', nav: ['painel', 'agenda', 'pacientes', 'orcamentos', 'faturamento', 'caixa', 'financeiro', 'whatsapp', 'config'], clin: true },
    dentista: { nome: 'Dra. Hemanuelly Brito', cargo: 'Dentista', nav: ['painel', 'agenda', 'pacientes', 'orcamentos', 'faturamento'], clin: true, own: 'hb' },
    recepcao: { nome: 'Juliana Melo', cargo: 'Recepção', nav: ['painel', 'agenda', 'pacientes', 'orcamentos', 'caixa', 'whatsapp'], clin: false }
  };
  var R = function () { return ROLES[S.role]; };

  /* ================= login ================= */
  var renderLogin = function () {
    app.innerHTML = '<main class="alogin" id="main"><form class="card" id="lf">' +
      '<div class="row between"><span class="row" style="gap:10px;font-weight:700;font-size:18px">' + I('tooth', 26) + 'OdontoFlow</span><span class="proto">Protótipo</span></div>' +
      '<div class="stack" style="gap:4px"><h1 style="font-size:24px">Acesso da equipe</h1><p class="muted">Maré Odontologia · Boa Viagem</p></div>' +
      '<label class="field">E-mail<input class="input" type="email" value="equipe@mareodonto.exemplo" autocomplete="username"></label>' +
      '<label class="field">Senha<input class="input" type="password" value="demonstracao" autocomplete="current-password"></label>' +
      '<label class="field">Código de verificação (2FA)<input class="input" inputmode="numeric" value="604 218" aria-describedby="h2fa"></label><p class="small muted" id="h2fa" style="margin-top:-12px">Do aplicativo autenticador. Obrigatório para acessar prontuários.</p>' +
      '<fieldset style="border:0;padding:0;margin:0" class="stack"><legend class="field" style="margin-bottom:8px">Entrar como (demonstração)</legend><div class="seg" id="rs">' +
      [['gestor', 'Gestor'], ['dentista', 'Dentista'], ['recepcao', 'Recepção']].map(function (r) { return '<button type="button" data-r="' + r[0] + '" aria-pressed="' + (S.role === r[0]) + '">' + r[1] + '</button>'; }).join('') + '</div></fieldset>' +
      '<button class="btn btn-p" id="lgo">Entrar</button><p class="small muted row" style="gap:8px">' + I('lock', 16) + 'Todo acesso a prontuário fica registrado no log de auditoria.</p></form></main>';
    app.querySelectorAll('[data-r]').forEach(function (b) { b.addEventListener('click', function () { S.role = b.dataset.r; save(); renderLogin(); }); });
    document.getElementById('lf').addEventListener('submit', function (e) {
      e.preventDefault(); var b = document.getElementById('lgo'); b.disabled = true; b.innerHTML = '<span class="spin"></span>Entrando…';
      setTimeout(function () { S.logged = true; save(); location.hash = '#painel'; render(); }, 600);
    });
  };

  /* ================= moldura ================= */
  var NAV = { painel: ['Painel', 'chart'], agenda: ['Agenda', 'cal'], pacientes: ['Pacientes', 'users'], orcamentos: ['Orçamentos', 'funnel'], faturamento: ['Faturamento', 'trend'], caixa: ['Recebimentos', 'card'], financeiro: ['Financeiro', 'money'], whatsapp: ['WhatsApp', 'whats'], config: ['Configurações', 'gear'] };
  var frame = function (route, inner) {
    var r = R(), waNeed = WA.filter(function (w) { return w.need; }).length;
    return '<div class="ash" id="ash"><aside class="aside" aria-label="Menu"><a class="brand" href="#painel">' + I('tooth', 24) + 'OdontoFlow</a><div class="clinic">Maré Odontologia · Boa Viagem</div><nav class="stack" style="gap:2px">' +
      r.nav.map(function (k) { return '<a href="#' + k + '"' + (route.split('/')[0] === k ? ' aria-current="page"' : '') + '>' + I(NAV[k][1]) + NAV[k][0] + (k === 'whatsapp' && waNeed ? '<span class="count">' + waNeed + '</span>' : '') + '</a>'; }).join('') +
      '</nav><div class="sep">Atalhos</div><nav class="stack" style="gap:2px"><a href="../" target="_blank" rel="noopener">' + I('home') + 'Site da clínica</a><a href="../paciente/" target="_blank" rel="noopener">' + I('user') + 'Área do paciente</a></nav>' +
      '<div class="foot">' + I('shield', 14) + ' LGPD · dados isolados por clínica · backup diário às 08:00</div></aside>' +
      '<div><header class="atop"><button class="icon-btn menu-btn" data-act="menu" aria-label="Abrir menu">' + I('menu', 18) + '</button>' +
      '<div class="search" role="search"><label for="gs" style="position:absolute;left:-999px">Buscar</label>' + I('search', 18) + '<input class="input" id="gs" placeholder="Buscar paciente, telefone ou CPF" autocomplete="off"><kbd>/</kbd><div class="sres" id="sres" hidden></div></div>' +
      '<div class="row" style="gap:8px;margin-left:auto"><button class="btn btn-p btn-sm" data-act="newappt">' + I('plus', 16) + '<span class="hide-sm">Agendar</span></button>' +
      '<button class="icon-btn" data-act="theme" aria-label="Alternar tema">' + I(O.theme() === 'dark' ? 'sun' : 'moon', 18) + '</button>' +
      '<label style="position:absolute;left:-999px" for="rolesel">Perfil</label><select class="select" id="rolesel" style="width:auto;min-height:40px" title="Trocar perfil (demonstração)">' +
      Object.keys(ROLES).map(function (k) { return '<option value="' + k + '"' + (S.role === k ? ' selected' : '') + '>' + ROLES[k].cargo + ' · ' + ROLES[k].nome.split(' ')[0] + (ROLES[k].nome.indexOf('Dra.') === 0 ? ' ' + ROLES[k].nome.split(' ')[1] : '') + '</option>'; }).join('') + '</select>' +
      '<button class="icon-btn" data-act="logout" aria-label="Sair">' + I('out', 18) + '</button></div></header>' +
      '<main class="amain" id="main">' + inner + '</main></div></div>';
  };
  var ph = function (t, sub, right) { return '<div class="ph1"><div class="stack" style="gap:4px">' + (sub ? '<p class="muted">' + sub + '</p>' : '') + '<h1>' + t + '</h1></div>' + (right || '') + '</div>'; };
  var spark = function (vals, color) {
    var mx = Math.max.apply(null, vals), mn = Math.min.apply(null, vals), w = 120, h = 36;
    var pts = vals.map(function (v, i) { return (i / (vals.length - 1) * w).toFixed(1) + ',' + (h - 4 - (v - mn) / (mx - mn || 1) * (h - 8)).toFixed(1); }).join(' ');
    return '<svg class="spark" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" aria-hidden="true"><polyline points="' + pts + '" fill="none" stroke="' + (color || 'var(--accent)') + '" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>';
  };
  var aiBox = function (title, body, actions) {
    return '<div class="ai-box"><div class="ai-h">' + I('spark', 16) + esc(title) + '<span class="badge b-ai" style="margin-left:auto">IA</span></div><div style="font-size:14px">' + body + '</div>' + (actions ? '<div class="row wrap" style="gap:8px;margin-top:10px">' + actions + '</div>' : '') + '</div>';
  };

  /* ================= páginas ================= */
  var pages = {};

  pages.painel = function () {
    var r = R(), own = r.own;
    var hoje = AG.filter(function (a) { return !a.block && (!own || a.d === own); });
    var risk = hoje.filter(function (a) { return a.risk >= 50; });
    var reat = PACS.filter(function (p) { return p.ult < -180; });
    var parado = ORC.filter(function (o) { var c = S.orc.filter(function (x) { return x.id === o.id; })[0]; return c.col === 'neg' && o.dias >= 7; });
    var rec = S.role === 'recepcao', gest = S.role === 'gestor';
    var daySum = function (ids, d) { return ids.reduce(function (t, id) { var dp = dayProd(id, d); return t + Object.keys(dp).reduce(function (a, c) { return a + dp[c].v; }, 0); }, 0); };
    var ids = own ? [own] : DENTS.map(function (d) { return d.id; });
    var last7 = [6, 5, 4, 3, 2, 1, 0].map(function (n) { return daySum(ids, O.addDays(O.today(), -n)); });
    var sumP = function (per) { return ids.reduce(function (t, id) { return t + prodOf(id, per).v; }, 0); };
    var fHoje = sumP('hoje'), fMes = sumP('mes'), mesNome = MESES[O.today().getMonth()];
    var aguard = AG.filter(function (a) { return !a.block && (a.st === 'done' || a.st === 'att' || a.st === 'chk') && !S.pay[payKey(a)]; }).length;
    var k = rec
      ? [['Consultas hoje', hoje.length, hoje.filter(function (a) { return a.st === 'done'; }).length + ' atendidas até agora', '', null], ['Confirmadas', hoje.filter(function (a) { return a.st !== 'pend' && a.st !== 'miss'; }).length, 'inclui quem já chegou', '', null], ['A confirmar', hoje.filter(function (a) { return a.st === 'pend'; }).length, risk.length + ' com risco alto de falta', risk.length ? 'down' : '', null], ['Aguardando pagamento', aguard, '<a href="#caixa">Abrir recebimentos</a>', '', null]]
      : own
      ? [['Consultas hoje', hoje.length, hoje.filter(function (a) { return a.st === 'done'; }).length + ' concluídas', '', null], ['Meu faturamento bruto · hoje', brl(fHoje), 'líquido ' + brl(liq(fHoje)), '', last7], ['Meu faturamento bruto · ' + mesNome, brl(fMes), 'líquido ' + brl(liq(fMes)), '', null], ['Orçamentos aprovados', '64%', '+6 p.p. no trimestre', 'up', [52, 55, 58, 57, 60, 62, 64]]]
      : [['Faturamento bruto · hoje', brl(fHoje), 'líquido ' + brl(liq(fHoje)), '', last7], ['Faturamento bruto · ' + mesNome, brl(fMes), 'líquido ' + brl(liq(fMes)) + ' · <a href="#faturamento">por dentista</a>', '', null], ['Taxa de faltas (30 dias)', '7,8%', '−3,1 p.p. após lembretes com IA', 'up', [12, 11.5, 10.9, 10, 9.2, 8.4, 7.8]], ['Conversão de orçamentos', '58%', 'ticket médio ' + brl(2860), 'up', [49, 51, 50, 54, 55, 57, 58]]];
    var weeks = [3, 2, 1, 0].map(function (w) { var t = 0; for (var i = 0; i < 7; i++) t += daySum(ids, O.addDays(O.today(), -(w * 7 + i + 1))); return t / 1000; });
    var wGoal = weeks.reduce(function (a, b) { return a + b; }, 0) / 4 * 1.05;
    weeks = weeks.map(function (v) { return [Math.round(v * 10) / 10, Math.round(wGoal * 10) / 10]; });
    var origem = [['Indicação', 34], ['Google', 27], ['Instagram', 22], ['Site (agenda online)', 17]];
    var hr = new Date().getHours(), greet = hr < 12 ? 'Bom dia' : hr < 18 ? 'Boa tarde' : 'Boa noite';
    return ph((own ? greet + ', Dra. Hemanuelly' : greet + ', ' + r.nome.split(' ')[0]), O.longDate(O.today()).replace(/^./, function (c) { return c.toUpperCase(); }) + (own ? ' · sua visão' : ' · visão da clínica'), '<span class="proto">Dados fictícios</span>') +
      '<div class="grid g4" style="margin-bottom:16px">' + k.map(function (x) { return '<section class="card kpi"><span class="small muted">' + x[0] + '</span><span class="v tnum">' + x[1] + '</span><span class="d ' + x[3] + '">' + x[2] + '</span>' + (x[4] ? spark(x[4]) : '') + '</section>'; }).join('') + '</div>' +
      '<div class="grid" style="grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:16px" id="pgrid">' +
      '<section class="card"><div class="card-h"><h3>Agenda de hoje</h3><a class="small" href="#agenda">Abrir agenda</a></div><div class="stack" style="gap:6px">' +
      hoje.slice().sort(function (a, b) { return a.h < b.h ? -1 : 1; }).slice(0, 9).map(function (a) {
        var p = pac(a.p), s = ST[a.st];
        return '<button class="row between" data-appt="' + a.d + '|' + a.h + '" style="padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:var(--surface);cursor:pointer;font:inherit;color:inherit;text-align:left"><span class="row" style="gap:12px;min-width:0"><strong class="tnum" style="width:46px">' + a.h + '</strong><span style="min-width:0"><strong style="display:block;font-size:14px">' + esc(p.nome) + '</strong><span class="small muted">' + esc(a.proc) + (own ? '' : ' · ' + dent(a.d).curto) + '</span></span></span><span class="row" style="gap:6px">' + (a.risk >= 50 ? '<span class="badge b-bad">' + a.risk + '% risco</span>' : '') + '<span class="badge ' + s[2] + '">' + s[0] + '</span></span></button>';
      }).join('') + '</div></section>' +
      '<div class="stack" style="gap:16px">' +
      aiBox('O que merece atenção hoje',
        '<ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px">' +
        '<li><strong>' + risk.length + ' pacientes com alto risco de falta</strong> hoje. Um lembrete com pedido de confirmação reduz faltas.</li>' +
        (own ? '' : '<li><strong>' + reat.length + ' pacientes sem retorno há mais de 6 meses.</strong> Campanha de retorno semestral pronta para enviar.</li>') +
        '<li><strong>' + parado.length + ' orçamentos parados</strong> há mais de 7 dias' + (rec ? '. Vale um contato de acompanhamento.' : ', somando ' + brl(parado.reduce(function (s, o) { return s + o.v; }, 0)) + '.') + '</li>' + (rec && aguard ? '<li><strong>' + aguard + ' atendimento' + (aguard > 1 ? 's' : '') + ' aguardando pagamento</strong> na recepção.</li>' : '') +
        '<li>Paciente das 10:00 (Luciana) está <strong>gestante</strong>: evite anestésico com vasoconstritor sem avaliação.</li></ul>',
        '<button class="btn btn-ai btn-sm" data-act="remind">' + I('send', 14) + 'Enviar lembretes</button>' + (own ? '' : '<button class="btn btn-o btn-sm" data-act="recall">Revisar campanha</button>') + '<a class="btn btn-o btn-sm" href="#orcamentos">Ver orçamentos</a>') +
      '<p class="small muted" style="margin-top:-8px">Sugestões da IA. Nada é enviado sem a sua confirmação.</p>' +
      (own ? '' : (gest ? '<section class="card"><div class="card-h"><h3>Faturamento bruto por semana</h3><span class="small muted">mil R$ · meta em cinza</span></div><div class="bars">' + weeks.map(function (w, i) { var mx = Math.max.apply(null, weeks.map(function (q) { return Math.max(q[0], q[1]); })) * 1.08 || 1; return '<div class="b"><div class="row" style="gap:4px;align-items:flex-end;height:100%;width:100%;justify-content:center"><i class="goal" style="height:' + (w[1] / mx * 100) + '%;max-width:18px"></i><i style="height:' + (w[0] / mx * 100) + '%;max-width:26px" title="' + brl(w[0] * 1000) + '"></i></div><span>' + (i === 3 ? 'Últ. 7 d' : 'Sem −' + (3 - i)) + '</span></div>'; }).join('') + '</div></section>' : '') +
        '<section class="card"><div class="card-h"><h3>Origem dos pacientes novos</h3><span class="small muted">últimos 90 dias</span></div><div class="stack" style="gap:10px">' + origem.map(function (o) { return '<div class="stack" style="gap:4px"><div class="row between small"><span>' + o[0] + '</span><strong class="tnum">' + o[1] + '%</strong></div><div class="bar"><i style="width:' + o[1] + '%"></i></div></div>'; }).join('') + '</div></section>') +
      '</div></div>';
  };

  /* agenda */
  var agDay = 0;
  pages.agenda = function () {
    var r = R(), cols = r.own ? DENTS.filter(function (d) { return d.id === r.own; }) : DENTS;
    var day = O.addDays(O.today(), agDay), isToday = agDay === 0;
    var grid = 'grid-template-columns:64px repeat(' + cols.length + ',minmax(190px,1fr))';
    var cell = function (d, h) {
      var a = isToday ? AG.filter(function (x) { return x.d === d.id && x.h === h; })[0] : null;
      if (!isToday && (h === '12:00')) a = { block: 'Almoço' };
      if (a && a.block) return '<div class="slot"><div class="appt st-block"><strong>' + esc(a.block) + '</strong></div></div>';
      if (a) {
        var p = pac(a.p), s = ST[a.st];
        return '<div class="slot"><button class="appt ' + s[1] + '" data-appt="' + a.d + '|' + a.h + '" aria-label="' + esc(p.nome + ', ' + a.proc + ', ' + s[0]) + '"><strong>' + esc(p.nome.split(' ').slice(0, 2).join(' ')) + '</strong>' + esc(a.proc) + (p.alertas.length ? ' · <span style="color:var(--bad)">' + I('alert', 11) + '</span>' : '') + (a.risk >= 50 ? '<span class="risk">' + a.risk + '%</span>' : '') + '</button></div>';
      }
      return '<div class="slot free" data-free="' + d.id + '|' + h + '" role="button" tabindex="0" aria-label="Agendar ' + d.curto + ' às ' + h + '"></div>';
    };
    return ph('Agenda', O.longDate(day).replace(/^./, function (c) { return c.toUpperCase(); }),
      '<div class="row wrap"><div class="row" style="gap:6px"><button class="icon-btn" data-day="-1" aria-label="Dia anterior">' + I('left', 18) + '</button><button class="btn btn-o btn-sm" data-day="0">Hoje</button><button class="icon-btn" data-day="1" aria-label="Próximo dia">' + I('right', 18) + '</button></div><div class="seg"><button aria-pressed="true">Dia</button><button data-act="soon">Semana</button><button data-act="soon">Mês</button></div><button class="btn btn-p" data-act="newappt">' + I('plus', 16) + 'Novo agendamento</button></div>') +
      '<div class="row between wrap" style="margin-bottom:12px"><div class="legend">' + Object.keys(ST).map(function (k) { return '<span><i class="dot ' + ST[k][1] + '" style="border-left:0;border:2px solid"></i>' + ST[k][0] + '</span>'; }).join('') + '<span><span class="risk" style="position:static">72%</span>Risco de falta (IA)</span></div>' +
      (isToday ? '<span class="small muted">Lista de espera: <strong>3 pacientes</strong> · encaixe sugerido às 11:20 se houver falta</span>' : '') + '</div>' +
      '<div class="agenda" style="' + grid + '"><div class="hcell" style="left:0;z-index:4;position:sticky"></div>' +
      cols.map(function (d) { return '<div class="hcell"><span class="av">' + O.initials(d.nome) + '</span><span style="min-width:0"><span style="display:block">' + d.curto + '</span><span class="small muted" style="font-weight:500">' + d.cad + ' · ' + d.esp + '</span></span></div>'; }).join('') +
      HOURS.map(function (h, i) { return '<div class="tcell" style="position:sticky;left:0' + (isToday && i === 3 ? ';position:sticky' : '') + '">' + h + '</div>' + cols.map(function (d) { return cell(d, h); }).join(''); }).join('') +
      '</div>';
  };

  var openAppt = function (key) {
    var k = key.split('|'), a = AG.filter(function (x) { return x.d === k[0] && x.h === k[1]; })[0]; if (!a) return;
    var p = pac(a.p), s = ST[a.st], d = dent(a.d);
    drawer('<div class="row between"><span class="badge ' + s[2] + '">' + s[0] + '</span><button class="icon-btn" data-close aria-label="Fechar">' + I('x', 18) + '</button></div>' +
      '<div class="row" style="gap:12px">' + avHTML(p, 'lg') + '<div><h2 style="font-size:20px">' + esc(p.nome) + '</h2><p class="small muted">' + p.idade + ' anos · ' + p.conv + ' · ' + p.tel + '</p></div></div>' +
      (p.alertas.length ? '<div class="row wrap" style="gap:6px">' + p.alertas.map(function (x) { return '<span class="alert-chip">' + I('alert', 12) + esc(x) + '</span>'; }).join('') + '</div>' : '') +
      '<div class="card" style="box-shadow:none"><div class="stack" style="gap:6px;font-size:14px"><div class="row between"><span class="muted">Horário</span><strong>' + a.h + ' · 40 min</strong></div><div class="row between"><span class="muted">Procedimento</span><strong>' + esc(a.proc) + '</strong></div><div class="row between"><span class="muted">Profissional</span><strong>' + d.curto + ' · ' + d.cad + '</strong></div>' +
      (function () { var x = atd(a), pg = S.pay[payKey(a)]; return '<div class="row between"><span class="muted">Valor do atendimento</span><strong class="tnum">' + brl(x.valor) + '</strong></div><div class="row between"><span class="muted">Pagamento</span><span>' + (x.conv ? '<span class="badge b-info">Plano · ' + esc(x.operadora) + '</span> ' : '<span class="badge b-neutral">Particular</span> ') + (pg ? '<span class="badge b-ok">' + (pg.forma === 'Convênio' ? 'Guia registrada' : 'Pago · ' + esc(pg.forma)) + '</span>' : '<span class="badge b-warn">A receber</span>') + '</span></div>'; })() +
      '</div></div>' + (R().nav.indexOf('caixa') >= 0 && !S.pay[payKey(a)] && a.st !== 'miss' ? '<button class="btn btn-o" data-drpay="' + payKey(a) + '">' + I('card', 16) + (atd(a).conv ? 'Registrar guia do plano' : 'Receber pagamento') + '</button>' : '') +
      (a.risk >= 30 ? aiBox('Risco de falta: ' + a.risk + '%', esc(a.why), '<button class="btn btn-ai btn-sm" data-act="remind1">Enviar lembrete com confirmação</button><button class="btn btn-o btn-sm" data-act="wait">Avisar lista de espera</button>') : '') +
      '<div class="stack" style="gap:8px"><span class="field">Mudar status</span><div class="row wrap" style="gap:6px">' +
      ['conf', 'chk', 'att', 'done', 'miss'].map(function (x) { return '<button class="chip" data-st="' + x + '" aria-pressed="' + (a.st === x) + '">' + ST[x][0] + '</button>'; }).join('') + '</div></div>' +
      '<div class="row wrap" style="margin-top:auto">' + (R().clin ? '<a class="btn btn-p" href="#pacientes/' + p.id + '">Abrir prontuário</a>' : '<a class="btn btn-p" href="#pacientes/' + p.id + '">Abrir cadastro</a>') + '<button class="btn btn-o" data-act="wa1">' + I('whats', 16) + 'WhatsApp</button></div>',
      function (el, close) {
        el.querySelectorAll('[data-st]').forEach(function (b) { b.addEventListener('click', function () { a.st = b.dataset.st; if (a.st !== 'pend') a.risk = 0; close(); O.toast('Status alterado para "' + ST[a.st][0] + '".'); render(); }); });
        el.querySelectorAll('a').forEach(function (x) { x.addEventListener('click', close); });
        var dp = el.querySelector('[data-drpay]'); if (dp) dp.addEventListener('click', function () { close(); payModal(dp.dataset.drpay); });
      });
  };

  /* novo agendamento rápido (meta: < 30 s) */
  var newAppt = function (pre) {
    pre = pre || {};
    modal('<div class="row between" style="margin-bottom:14px"><h2 style="font-size:20px">Novo agendamento</h2><span class="small muted" id="timer">0 s</span></div>' +
      '<form class="stack" id="na" style="gap:14px"><label class="field">Paciente<input class="input" id="nap" list="pl" placeholder="Digite o nome ou telefone" autocomplete="off" value="' + esc(pre.p || '') + '"><datalist id="pl">' + PACS.map(function (p) { return '<option value="' + esc(p.nome) + '">'; }).join('') + '</datalist></label><button type="button" class="btn btn-g btn-sm" id="nanew" style="align-self:flex-start;margin-top:-6px">' + I('plus', 14) + 'Paciente novo? Cadastrar</button>' +
      '<div class="grid g2" style="gap:12px"><label class="field">Profissional<select class="select" id="nad">' + DENTS.map(function (d) { return '<option value="' + d.id + '"' + (pre.d === d.id ? ' selected' : '') + '>' + d.curto + '</option>'; }).join('') + '</select></label>' +
      '<label class="field">Horário<select class="select" id="nah">' + HOURS.filter(function (h) { return h !== '12:00'; }).map(function (h) { return '<option' + (pre.h === h ? ' selected' : '') + '>' + h + '</option>'; }).join('') + '</select></label></div>' +
      '<label class="field">Procedimento<select class="select" id="napr"><option>Avaliação</option><option>Limpeza e profilaxia</option><option>Restauração em resina</option><option>Canal</option><option>Urgência</option><option>Retorno</option></select></label>' +
      '<label class="check"><input type="checkbox" checked><span>Enviar confirmação automática no WhatsApp</span></label>' +
      '<div class="row wrap" style="justify-content:flex-end"><button type="button" class="btn btn-g" data-close>Cancelar</button><button class="btn btn-p">Agendar</button></div></form>',
      function (el, close) {
        el.querySelector('#nanew').addEventListener('click', function () { var d = el.querySelector('#nad').value, h = el.querySelector('#nah').value, nm = el.querySelector('#nap').value.trim(); el.querySelector('[data-close]').click(); newPatient({ nome: nm }, function (np) { newAppt({ d: d, h: h, p: np.nome }); }); });
        var t0 = Date.now(), tm = el.querySelector('#timer'), iv = setInterval(function () { tm.textContent = Math.round((Date.now() - t0) / 1000) + ' s'; }, 500);
        el.addEventListener('remove', function () { clearInterval(iv); });
        el.querySelector('#na').addEventListener('submit', function (e) {
          e.preventDefault(); clearInterval(iv);
          var nome = el.querySelector('#nap').value.trim(), p = PACS.filter(function (x) { return x.nome === nome; })[0];
          if (!p) { el.querySelector('#nap').focus(); O.toast('Escolha um paciente da lista (ou cadastre um novo).'); return; }
          var d = el.querySelector('#nad').value, h = el.querySelector('#nah').value;
          if (AG.some(function (x) { return x.d === d && x.h === h; })) { O.toast('Esse horário já está ocupado. Escolha outro.'); return; }
          AG.push({ d: d, h: h, p: p.id, proc: el.querySelector('#napr').value, st: 'pend' });
          close(); O.toast('Agendado em ' + Math.round((Date.now() - t0) / 1000) + ' s · confirmação enviada no WhatsApp.'); agDay = 0;
          if (location.hash === '#agenda') render(); else location.hash = '#agenda';
        });
      });
  };

  /* pacientes */
  var pfilter = '';
  pages.pacientes = function (sub) {
    if (sub) return ficha(pac(sub));
    var list = PACS.filter(function (p) { return !pfilter || (p.nome + p.tel).toLowerCase().indexOf(pfilter.toLowerCase()) >= 0; });
    return ph('Pacientes', PACS.length + ' cadastrados · ' + PACS.filter(function (p) { return p.retorno < 0; }).length + ' com retorno vencido', '<button class="btn btn-p" data-act="soon">' + I('plus', 16) + 'Novo paciente</button>').replace('data-act="soon"', 'data-act="newpac"') +
      '<div class="row wrap" style="margin-bottom:14px"><input class="input" id="pf" placeholder="Filtrar por nome ou telefone" value="' + esc(pfilter) + '" style="max-width:340px"><div class="seg"><button aria-pressed="true">Todos</button><button data-act="soon">Retorno vencido</button><button data-act="soon">Com saldo</button></div></div>' +
      '<div class="table-wrap"><table><thead><tr><th>Paciente</th><th>Telefone</th><th>Convênio</th><th>Último atendimento</th><th>Retorno</th><th>Saldo</th></tr></thead><tbody>' +
      list.map(function (p) {
        return '<tr style="cursor:pointer" data-go="#pacientes/' + p.id + '"><td><a href="#pacientes/' + p.id + '" class="row" style="gap:10px;text-decoration:none;color:var(--text)">' + avHTML(p) + '<span><strong style="display:block">' + esc(p.nome) + '</strong><span class="small muted">' + p.idade + ' anos' + (p.alertas.length ? ' · <span style="color:var(--bad)">' + p.alertas.length + ' alerta' + (p.alertas.length > 1 ? 's' : '') + '</span>' : '') + '</span></span></a></td><td class="tnum">' + p.tel + '</td><td>' + p.conv + '</td><td class="tnum">' + (p.ult == null ? '—' : O.dmy(O.addDays(O.today(), p.ult))) + '</td><td>' + (p.novo ? '<span class="badge b-info">Novo · 1ª consulta</span>' : p.retorno < 0 ? '<span class="badge b-warn">Vencido há ' + (-p.retorno) + ' d</span>' : '<span class="small muted">em ' + p.retorno + ' d</span>') + '</td><td class="tnum">' + (p.saldo ? '<span style="color:var(--bad);font-weight:600">' + brl(p.saldo) + '</span>' : '—') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  };

  var ptab = 'resumo';
  var ficha = function (p) {
    if (!p) return ph('Paciente não encontrado', '');
    var clin = R().clin;
    var tabs = clin ? [['resumo', 'Resumo'], ['odonto', 'Odontograma'], ['evolucao', 'Evolução clínica'], ['anamnese', 'Anamnese'], ['imagens', 'Imagens'], ['fin', 'Financeiro']] : [['resumo', 'Cadastro'], ['imagens', 'Documentos'], ['fin', 'Financeiro']];
    if (!tabs.some(function (t) { return t[0] === ptab; })) ptab = 'resumo';
    return '<a href="#pacientes" class="small row" style="gap:4px;margin-bottom:12px;text-decoration:none">' + I('left', 16) + 'Pacientes</a>' +
      '<section class="card"><div class="row between wrap" style="gap:16px"><div class="row" style="gap:14px"><label class="avpick" title="Alterar foto do paciente">' + avHTML(p, 'lg') + '<span class="avcam" aria-hidden="true">' + I('cam', 14) + '</span><span style="position:absolute;left:-999px">Alterar foto do paciente</span><input type="file" accept="image/*" data-avatar="' + p.id + '" hidden></label><div><h1 style="font-size:24px">' + esc(p.nome) + (p.novo ? ' <span class="badge b-info" style="vertical-align:middle">Novo</span>' : '') + '</h1><p class="muted small">' + p.idade + ' anos · ' + p.conv + ' · ' + p.tel + ' · paciente desde ' + (p.desde || 2023) + ' · origem: ' + p.origem + '</p></div></div>' +
      '<div class="row wrap" style="gap:8px"><button class="btn btn-o btn-sm" data-act="wa1">' + I('whats', 16) + 'WhatsApp</button><button class="btn btn-p btn-sm" data-act="newappt">' + I('cal', 16) + 'Agendar</button></div></div>' +
      (p.alertas.length ? '<div class="row wrap" style="gap:6px;margin-top:14px">' + p.alertas.map(function (x) { return '<span class="alert-chip">' + I('alert', 12) + esc(x) + '</span>'; }).join('') + '</div>' : '') + '</section>' +
      '<div class="ptabs" role="tablist">' + tabs.map(function (t) { return '<button role="tab" data-tab="' + t[0] + '" aria-selected="' + (ptab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      (!clin ? '<p class="small muted" style="margin:-8px 0 14px">' + I('lock', 14) + ' Perfil Recepção: dados clínicos (prontuário, odontograma, anamnese, fotos e radiografias) ficam ocultos.</p>' : '') +
      '<div role="tabpanel">' + TABP[ptab](p) + '</div>';
  };
  var TABP = {};
  TABP.resumo = function (p) {
    var clin = R().clin;
    return '<div class="grid" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:16px" id="rgrid">' +
      '<div class="stack" style="gap:16px">' +
      (clin && p.novo ? aiBox('Resumo do paciente', '<p>Paciente novo, sem histórico na clínica. ' + (p.alertas.length ? '<strong>Atenção: ' + esc(p.alertas.join('; ')) + '.</strong> ' : '') + 'O resumo é gerado depois da primeira consulta, a partir da anamnese, do odontograma e da evolução.</p>', '') : '') + (clin && !p.novo ? aiBox('Resumo do paciente', '<p>' + esc(p.nome.split(' ')[0]) + ', ' + p.idade + ' anos. ' + (p.alertas.length ? '<strong>Atenção: ' + esc(p.alertas.join('; ')) + '.</strong> ' : '') + 'Último atendimento em ' + O.dmy(O.addDays(O.today(), p.ult)) + '. Plano em andamento: restaurações em resina nos dentes 36 e 46 (1 de 4 etapas concluída). Higiene regular; sangramento gengival leve relatado na última anamnese.</p>', '<button class="btn btn-o btn-sm" data-tab="evolucao">Ver evolução</button>') + '<p class="small muted" style="margin-top:-8px">Gerado a partir do prontuário. Confira antes de usar; não é diagnóstico.</p>' : '') +
      '<section class="card"><div class="card-h"><h3>Próximas consultas</h3></div><div class="stack" style="gap:8px">' +
      (AG.filter(function (a) { return a.p === p.id; }).length ? '' : '<p class="small muted">Nenhuma consulta marcada.</p>') + AG.filter(function (a) { return a.p === p.id; }).map(function (a) { return '<div class="row between" style="font-size:14px"><span><strong>Hoje ' + a.h + '</strong> · ' + esc(a.proc) + '</span><span class="badge ' + ST[a.st][2] + '">' + ST[a.st][0] + '</span></div>'; }).join('') +
      '<div class="row between small muted"><span>Retorno semestral</span><span>' + O.dmy(O.addDays(O.today(), Math.max(p.retorno, 0) + 30)) + '</span></div></div></section></div>' +
      '<section class="card"><div class="card-h"><h3>Cadastro</h3><button class="btn btn-g btn-sm" data-act="soon">Editar</button></div><dl style="margin:0;display:grid;grid-template-columns:auto 1fr;gap:8px 16px;font-size:14px">' +
      [['CPF', p.cpf ? p.cpf.replace(/^(\d{3})\.(\d{3})\.(\d{3})-(\d{2})$/, '***.$2.$3-**') : '***.482.317-**'], ['Nascimento', p.nasc ? fmtD(p.nasc) : '14/03/' + (2026 - p.idade)], ['Telefone', p.tel], ['E-mail', esc(p.email || '—')], ['Convênio', p.conv + (p.cart ? ' · nº ' + esc(p.cart) : '')], ['Origem', p.origem], ['Responsável', p.resp ? esc(p.resp) : p.idade < 18 ? (p.alertas[0] || '').replace('Menor: resp. ', '') : '—'], ['Consentimento LGPD', '<span class="badge b-ok">' + (p.novo ? 'Autorizado no cadastro' : 'Assinado') + '</span>']].map(function (r) { return '<dt class="muted">' + r[0] + '</dt><dd style="margin:0;font-weight:500">' + r[1] + '</dd>'; }).join('') + '</dl></section></div>';
  };

  /* odontograma por face — FDI, permanente e decídua */
  var odoMode = 'perm', odoTool = 'carie';
  var TOOLS = [['carie', 'Cárie', '#E5484D'], ['rest', 'Restauração', '#2F80ED'], ['plan', 'A tratar (plano)', '#F2A33A'], ['ausente', 'Ausente', '#8A9BA0'], ['implante', 'Implante', '#7C5CDB'], ['coroa', 'Coroa', '#B8862B'], ['canal', 'Canal tratado', '#1C9C8A'], ['limpar', 'Limpar', 'transparent']];
  var toolColor = function (k) { return (TOOLS.filter(function (t) { return t[0] === k; })[0] || [])[2]; };
  TABP.odonto = function (p) {
    var key = 'p' + p.id;
    if (!S.odo[key]) S.odo[key] = p.novo ? {} : p.id === 1 ? { 36: { f: { O: 'plan' } }, 46: { f: { O: 'plan' } }, 16: { f: { O: 'rest', M: 'rest' } }, 18: { w: 'ausente' }, 26: { w: 'canal', f: { O: 'rest' } } } : { 46: { w: 'implante' }, 14: { f: { O: 'carie' } }, 38: { w: 'ausente' } };
    var data = S.odo[key];
    var rows = odoMode === 'perm' ? [[18, 17, 16, 15, 14, 13, 12, 11], [21, 22, 23, 24, 25, 26, 27, 28], [48, 47, 46, 45, 44, 43, 42, 41], [31, 32, 33, 34, 35, 36, 37, 38]] : [[55, 54, 53, 52, 51], [61, 62, 63, 64, 65], [85, 84, 83, 82, 81], [71, 72, 73, 74, 75]];
    var tooth = function (n) {
      var t = data[n] || {}, f = t.f || {}, w = t.w;
      var fill = function (face) { return f[face] ? ' style="fill:' + toolColor(f[face]) + '"' : ''; };
      var up = Math.floor(n / 10) % 4 === 1 || Math.floor(n / 10) % 4 === 2 || Math.floor(n / 10) === 5 || Math.floor(n / 10) === 6;
      var right = [1, 4, 5, 8].indexOf(Math.floor(n / 10)) >= 0; /* lado direito do paciente → M fica à direita na tela */
      var faces = { top: up ? 'V' : 'L', bottom: up ? 'L' : 'V', left: right ? 'D' : 'M', right: right ? 'M' : 'D' };
      var lbl = 'Dente ' + n + (w ? ', ' + (TOOLS.filter(function (x) { return x[0] === w; })[0] || [0, w])[1] : '');
      return '<div class="tooth' + (w === 'ausente' ? ' missing' : '') + '">' + (up ? '<span class="num">' + n + '</span>' : '') +
        '<svg viewBox="0 0 40 40" role="group" aria-label="' + lbl + '">' +
        '<polygon class="f" data-t="' + n + '" data-f="' + faces.top + '" points="0,0 40,0 28,12 12,12"' + fill(faces.top) + '><title>' + n + ' ' + faces.top + '</title></polygon>' +
        '<polygon class="f" data-t="' + n + '" data-f="' + faces.right + '" points="40,0 40,40 28,28 28,12"' + fill(faces.right) + '><title>' + n + ' ' + faces.right + '</title></polygon>' +
        '<polygon class="f" data-t="' + n + '" data-f="' + faces.bottom + '" points="40,40 0,40 12,28 28,28"' + fill(faces.bottom) + '><title>' + n + ' ' + faces.bottom + '</title></polygon>' +
        '<polygon class="f" data-t="' + n + '" data-f="' + faces.left + '" points="0,40 0,0 12,12 12,28"' + fill(faces.left) + '><title>' + n + ' ' + faces.left + '</title></polygon>' +
        '<rect class="f" data-t="' + n + '" data-f="O" x="12" y="12" width="16" height="16"' + fill('O') + '><title>' + n + ' O/I</title></rect>' +
        (w && w !== 'ausente' ? '<circle cx="20" cy="20" r="17" fill="none" stroke="' + toolColor(w) + '" stroke-width="3" pointer-events="none"/>' : '') +
        (w === 'ausente' ? '<path d="M4 4L36 36M36 4L4 36" stroke="var(--bad)" stroke-width="2.5" pointer-events="none"/>' : '') +
        '</svg>' + (!up ? '<span class="num">' + n + '</span>' : '') + '</div>';
    };
    var arch = function (a, b) { return '<div class="arch">' + a.map(tooth).join('') + '<span class="gap"></span>' + b.map(tooth).join('') + '</div>'; };
    var marks = Object.keys(data).reduce(function (acc, n) { var t = data[n]; if (t.w) acc.push(n + ': ' + (TOOLS.filter(function (x) { return x[0] === t.w; })[0] || [0, t.w])[1]); Object.keys(t.f || {}).forEach(function (f) { acc.push(n + ' ' + f + ': ' + (TOOLS.filter(function (x) { return x[0] === t.f[f]; })[0] || [0, ''])[1]); }); return acc; }, []);
    return '<section class="card stack" style="gap:16px"><div class="row between wrap"><div class="seg"><button data-odo="perm" aria-pressed="' + (odoMode === 'perm') + '">Permanente</button><button data-odo="dec" aria-pressed="' + (odoMode === 'dec') + '">Decídua</button></div>' +
      '<span class="small muted">Escolha a marcação e clique na face do dente (V, L, M, D, O/I). Clique no centro com "Ausente", "Implante", "Coroa" ou "Canal" para marcar o dente todo.</span></div>' +
      '<div class="tools" role="toolbar" aria-label="Marcações">' + TOOLS.map(function (t) { return '<button data-tool="' + t[0] + '" aria-pressed="' + (odoTool === t[0]) + '"><span class="sw" style="background:' + t[2] + '"></span>' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="odo">' + arch(rows[0], rows[1]) + '<div style="height:10px"></div>' + arch(rows[2], rows[3]) + '</div>' +
      odoImgs(p) + '<div class="row between wrap"><p class="small muted">' + (marks.length ? 'Marcações: ' + esc(marks.join(' · ')) : 'Nenhuma marcação.') + '</p><button class="btn btn-p btn-sm" data-act="plan">Gerar plano de tratamento</button></div></section>';
  };

  var odoImgs = function (p) {
    var cnt = {};
    M.list(p.id).forEach(function (r) { if (r.arquivada || !(M.TIPOS[r.tipo] || {}).clin) return; var s = String(r.dentes || ''), m = s.match(/(\d{2})\s*a\s*(\d{2})/); if (m) { cnt[m[1] + '–' + m[2]] = (cnt[m[1] + '–' + m[2]] || 0) + 1; return; } s.split(/[^\d]+/).filter(function (x) { return x.length === 2; }).forEach(function (n) { cnt[n] = (cnt[n] || 0) + 1; }); });
    var ks = Object.keys(cnt).sort();
    return ks.length ? '<div class="row wrap" style="gap:6px;align-items:center"><span class="small muted">Imagens por dente:</span>' + ks.map(function (n) { return '<button class="chip" style="min-height:34px" data-odoimg="' + n.slice(0, 2) + '">' + n + ' (' + cnt[n] + ')</button>'; }).join('') + '</div>' : '';
  };

  /* evolução clínica: assinada, imutável, com ditado por voz + organização por IA */
  TABP.evolucao = function (p) {
    var key = 'p' + p.id;
    if (!S.evo[key]) S.evo[key] = p.novo ? [] : [
      { d: O.dmy(O.addDays(O.today(), p.ult)), by: 'Dra. Hemanuelly Brito', t: 'S: Paciente relata sensibilidade ao frio na região posterior inferior esquerda.\nO: Cárie em esmalte/dentina na face oclusal do 36 e 46, vistas na radiografia. Gengiva com sangramento leve à sondagem.\nA: Cáries ativas 36 e 46. Gengivite leve.\nP: Profilaxia realizada. Orientação de higiene. Agendar restaurações em resina 36 e 46.', h: 'a3f9…e21c' }
    ];
    return '<div class="grid" style="grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:16px" id="egrid">' +
      '<section class="card stack" style="gap:12px"><div class="card-h" style="margin:0"><h3>Nova evolução · ' + O.dmy(O.today()) + '</h3><span id="recst"></span></div>' +
      '<textarea class="textarea" id="evt" style="min-height:200px" placeholder="Digite ou dite a evolução do atendimento…"></textarea>' +
      '<div class="row wrap" style="gap:8px"><button class="btn btn-o btn-sm" id="dict">' + I('mic', 16) + 'Ditar</button><button class="btn btn-ai btn-sm" id="org">' + I('spark', 16) + 'Organizar com IA (SOAP)</button><button class="btn btn-g btn-sm" data-act="soon">Modelos</button></div>' +
      '<label class="check"><input type="checkbox" id="evok"><span>Revisei o texto. Ele descreve o atendimento realizado.</span></label>' +
      '<div class="row wrap" style="justify-content:space-between"><span class="small muted">Depois de assinada, a evolução não pode ser editada (só complementada).</span><button class="btn btn-p" id="evsign" disabled>' + I('lock', 16) + 'Assinar evolução</button></div>' +
      '<p class="ai-note">O ditado e a organização por IA são rascunhos. A responsabilidade e a assinatura são do profissional.</p></section>' +
      '<section class="card"><div class="card-h"><h3>Histórico</h3><span class="small muted">' + S.evo[key].length + ' registro' + (S.evo[key].length === 1 ? '' : 's') + '</span></div>' + (S.evo[key].length ? '' : '<p class="small muted">Nenhuma evolução registrada ainda.</p>') + '<div class="evo">' +
      S.evo[key].slice().reverse().map(function (e) { return '<div class="it"><div class="row between wrap"><strong>' + e.d + ' · ' + esc(e.by) + '</strong><span class="badge b-ok">' + I('lock', 12) + 'Assinada</span></div><p style="white-space:pre-line;font-size:14px;margin-top:6px">' + esc(e.t) + '</p><p class="hash" style="margin-top:6px">Assinatura digital · hash ' + e.h + '</p></div>'; }).join('') +
      '</div></section></div>';
  };
  TABP.anamnese = function (p) {
    var q = [['Alergias', p.alertas.filter(function (a) { return /Alergia/.test(a); }).join(', ').replace('Alergia: ', '') || 'Nega'], ['Anticoagulante / AAS', /Anticoag/.test(p.alertas.join()) ? 'Sim · varfarina 5 mg' : 'Não'], ['Diabetes', /Diabetes/.test(p.alertas.join()) ? 'Sim · tipo 2, controlada' : 'Não'], ['Pressão alta / cardiopatia', /Hipertenso/.test(p.alertas.join()) ? 'Sim · losartana 50 mg' : 'Não'], ['Gestação / amamentação', /Gestante/.test(p.alertas.join()) ? 'Sim · 22 semanas' : 'Não'], ['Fumante', /Fumante/.test(p.alertas.join()) ? 'Sim · 10 cigarros/dia' : 'Não'], ['Sangramento gengival', 'Às vezes, ao escovar']];
    return '<section class="card"><div class="card-h"><h3>Anamnese</h3>' + (p.novo ? '<span class="badge b-warn">Informada no cadastro · aguardando ficha completa do paciente</span>' : '<span class="badge b-info">Preenchida pelo paciente no portal · ' + O.dmy(O.addDays(O.today(), -2)) + '</span>') + '</div><div class="table-wrap" style="box-shadow:none"><table><tbody>' +
      q.map(function (r) { var alert = !/^(Não|Nega)/.test(r[1]) && r[0] !== 'Sangramento gengival'; return '<tr><td class="muted" style="width:40%">' + r[0] + '</td><td><strong' + (alert ? ' style="color:var(--bad)"' : '') + '>' + esc(r[1]) + '</strong>' + (alert ? ' <span class="alert-chip" style="margin-left:6px">alerta</span>' : '') + '</td></tr>'; }).join('') +
      '</tbody></table></div><p class="small muted" style="margin-top:10px">Respostas com alerta aparecem no topo do prontuário e na agenda.</p></section>';
  };
  TABP.fin = function (p) {
    var mine = REC.filter(function (r) { return r.p === p.id; });
    return '<div class="table-wrap"><table><thead><tr><th>Descrição</th><th>Vencimento</th><th>Forma</th><th>Valor</th><th>Situação</th></tr></thead><tbody>' +
      (mine.length ? mine.map(recRow).join('') : '<tr><td colspan="5" class="muted">Sem lançamentos.</td></tr>') + '</tbody></table></div>';
  };

  /* ================= imagens do prontuário ================= */
  var M = window.OFMedia;
  var imgF = { tipo: 'all', etapa: 'all', dente: '', arq: false }, imgSel = [];
  var docOnly = function () { return !R().clin; };
  var audit = function (acao, nomePac) {
    var d = new Date();
    S.aud = S.aud || [];
    S.aud.push([O.pad(d.getHours()) + ':' + O.pad(d.getMinutes()), R().cargo + ' · ' + R().nome.split(' ').slice(0, R().nome.indexOf('Dra.') === 0 ? 2 : 1).join(' '), acao, nomePac || '—']);
    if (S.aud.length > 60) S.aud.shift();
    save();
  };
  var avHTML = function (p, cls) {
    var u = M.avatar(p.id);
    return u ? '<img class="av ' + (cls || '') + '" src="' + u + '" alt="" style="object-fit:cover;padding:0">' : '<span class="av ' + (cls || '') + '">' + O.initials(p.nome) + '</span>';
  };
  var fmtD = function (iso) { var p = String(iso).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : iso; };
  var isoToday = function () { var d = new Date(); return d.getFullYear() + '-' + O.pad(d.getMonth() + 1) + '-' + O.pad(d.getDate()); };
  var tiposVis = function () { return Object.keys(M.TIPOS).filter(function (k) { return docOnly() ? M.TIPOS[k].doc : true; }); };
  var matchDente = function (rec, q) {
    if (!q) return true;
    var s = String(rec.dentes || ''), m = s.match(/(\d{2})\s*a\s*(\d{2})/);
    if (s.split(/[^\d]+/).indexOf(q) >= 0) return true;
    if (m) { var a = +m[1], b = +m[2], n = +q; var qa = Math.floor(a / 10), qb = Math.floor(b / 10), qn = Math.floor(n / 10); if (qa === qb) return qn === qa && n >= Math.min(a, b) && n <= Math.max(a, b); return (qn === qa && n <= a) || (qn === qb && n <= b); }
    return false;
  };
  var imgsOf = function (p) {
    return M.list(p.id).filter(function (r) {
      var t = M.TIPOS[r.tipo] || {};
      if (docOnly() && !t.doc) return false;
      if (!imgF.arq && r.arquivada) return false;
      if (imgF.tipo === 'rx' && !t.rx) return false;
      if (imgF.tipo === 'foto' && !t.foto) return false;
      if (imgF.tipo === 'doc' && !t.doc) return false;
      if (imgF.etapa !== 'all' && r.etapa !== imgF.etapa) return false;
      return matchDente(r, imgF.dente);
    }).sort(function (a, b) { return a.data < b.data ? 1 : a.data > b.data ? -1 : (a.criado < b.criado ? 1 : -1); });
  };

  TABP.imagens = function (p) {
    var list = imgsOf(p), totAll = M.list(p.id).filter(function (r) { return !docOnly() || (M.TIPOS[r.tipo] || {}).doc; }).length;
    imgSel = imgSel.filter(function (id) { return list.some(function (r) { return r.id === id; }); });
    var groups = {}; list.forEach(function (r) { (groups[r.data] = groups[r.data] || []).push(r); });
    var thumb = function (r) {
      var t = M.TIPOS[r.tipo] || { nome: r.tipo }, sel = imgSel.indexOf(r.id) >= 0, pdf = r.mime === 'application/pdf';
      return '<figure class="card imgcard' + (sel ? ' sel' : '') + (r.arquivada ? ' arch' : '') + '" style="margin:0;padding:8px">' +
        '<button class="imgthumb' + (t.rx ? ' rx' : '') + '" data-view="' + r.id + '" aria-label="Abrir ' + esc(t.nome) + ' de ' + fmtD(r.data) + '">' +
        (pdf ? '<span class="pdf">' + I('doc', 34) + '<span>PDF</span></span>' : '<img src="' + M.url(r) + '" alt="" loading="lazy">') + '</button>' +
        (!docOnly() && !pdf ? '<label class="imgpick" title="Selecionar para comparar"><input type="checkbox" data-pick="' + r.id + '"' + (sel ? ' checked' : '') + '><span>Comparar</span></label>' : '') +
        '<figcaption style="margin-top:8px;display:flex;flex-direction:column;gap:4px"><strong style="font-size:13px">' + esc(t.nome) + '</strong>' +
        '<span class="small muted">' + (r.dentes ? 'Dente ' + esc(r.dentes) : 'Sem dente') + '</span>' +
        '<span class="row wrap" style="gap:4px">' + (r.etapa ? '<span class="badge b-info">' + M.ETAPAS[r.etapa] + '</span>' : '') + (r.mkt ? '<span class="badge b-ok" title="Termo de uso de imagem assinado">Divulgação autorizada</span>' : '') + (r.exemplo ? '<span class="badge b-neutral">Exemplo</span>' : '') + (r.arquivada ? '<span class="badge b-warn">Arquivada</span>' : '') + '</span></figcaption></figure>';
    };
    var chip = function (k, l) { return '<button class="chip" data-imgf="tipo" data-v="' + k + '" aria-pressed="' + (imgF.tipo === k) + '">' + l + '</button>'; };
    return '<div class="stack" id="imgzone" style="gap:14px">' +
      '<div class="row between wrap"><div class="stack" style="gap:2px"><strong>' + (docOnly() ? 'Documentos do paciente' : 'Imagens clínicas') + '</strong><span class="small muted">' + totAll + ' arquivo' + (totAll === 1 ? '' : 's') + ' · ' + I('lock', 12) + ' armazenamento privado, cada acesso fica no log</span></div>' +
      '<div class="row wrap" style="gap:8px">' + (!docOnly() ? '<button class="btn btn-o btn-sm" data-act="cmp"' + (imgSel.length === 2 ? '' : ' disabled') + '>' + I('right', 16) + 'Comparar (' + imgSel.length + '/2)</button>' : '') +
      '<label class="btn btn-o btn-sm" style="cursor:pointer">' + I('cam', 16) + 'Câmera<input type="file" accept="image/*" capture="environment" data-up="cam" hidden></label>' +
      '<label class="btn btn-p btn-sm" style="cursor:pointer">' + I('plus', 16) + 'Enviar ' + (docOnly() ? 'documentos' : 'imagens') + '<input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" multiple data-up="files" hidden></label></div></div>' +
      (!docOnly() ? '<div class="row wrap" style="gap:8px">' + chip('all', 'Todas') + chip('foto', 'Fotos') + chip('rx', 'Radiografias') + chip('doc', 'Documentos') +
        '<label class="sr" for="imgEt" style="position:absolute;left:-999px">Etapa</label><select class="select" id="imgEt" style="width:auto;min-height:40px"><option value="all">Todas as etapas</option>' + Object.keys(M.ETAPAS).filter(Boolean).map(function (k) { return '<option value="' + k + '"' + (imgF.etapa === k ? ' selected' : '') + '>' + M.ETAPAS[k] + '</option>'; }).join('') + '</select>' +
        '<label class="sr" for="imgDe" style="position:absolute;left:-999px">Dente</label><input class="input" id="imgDe" inputmode="numeric" maxlength="2" placeholder="Dente (ex.: 36)" value="' + esc(imgF.dente) + '" style="width:150px;min-height:40px">' +
        '<label class="check" style="align-items:center"><input type="checkbox" id="imgArq"' + (imgF.arq ? ' checked' : '') + '><span>Mostrar arquivadas</span></label>' +
        (imgF.tipo !== 'all' || imgF.etapa !== 'all' || imgF.dente || imgF.arq ? '<button class="btn btn-g btn-sm" data-act="imgclear">Limpar filtros</button>' : '') + '</div>' : '') +
      (list.length
        ? Object.keys(groups).sort().reverse().map(function (d) { return '<section class="stack" style="gap:8px"><h3 class="small muted" style="font-size:13px;text-transform:uppercase;letter-spacing:.06em">' + fmtD(d) + ' · ' + groups[d].length + ' arquivo' + (groups[d].length > 1 ? 's' : '') + '</h3><div class="imggrid">' + groups[d].map(thumb).join('') + '</div></section>'; }).join('')
        : '<label class="drop" for="dropIn"><span class="av lg" style="border-radius:16px">' + I('plus', 26) + '</span><strong>' + (totAll ? 'Nenhum arquivo com esses filtros' : 'Arraste ' + (docOnly() ? 'documentos' : 'fotos, radiografias ou PDFs') + ' para cá') + '</strong><span class="small muted">ou clique para escolher · também dá para colar um print com Ctrl+V</span><input id="dropIn" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" multiple data-up="files" hidden></label>') +
      '<p class="small muted">Demonstração: as imagens enviadas ficam guardadas só neste navegador. Fotos são reduzidas e têm os dados ocultos (como localização do celular) removidos no envio.</p>' +
      (!docOnly() ? aiBox('Análise assistida de radiografia (em breve)', 'Na versão final, a IA destaca na imagem possíveis cáries, perda óssea e restaurações com problema, como uma segunda opinião. O diagnóstico continua sendo do dentista.', '') : '') +
      '</div>';
  };

  /* janela de envio: classifica cada arquivo antes de salvar */
  var uploadModal = function (p, files) {
    files = Array.prototype.slice.call(files || []);
    if (!files.length) return;
    var tipos = tiposVis(), defT = docOnly() ? 'doc_id' : 'intraoral';
    var rows = files.map(function (f, i) {
      var isImg = /^image\//.test(f.type);
      return { f: f, i: i, url: isImg ? URL.createObjectURL(f) : '', tipo: f.type === 'application/pdf' ? (docOnly() ? 'doc_outro' : 'doc_outro') : defT, data: isoToday(), dentes: '', etapa: '', mkt: false };
    });
    var optT = function (v) { return tipos.map(function (k) { return '<option value="' + k + '"' + (v === k ? ' selected' : '') + '>' + M.TIPOS[k].nome + '</option>'; }).join(''); };
    var optE = function (v) { return Object.keys(M.ETAPAS).map(function (k) { return '<option value="' + k + '"' + (v === k ? ' selected' : '') + '>' + M.ETAPAS[k] + '</option>'; }).join(''); };
    var rowHTML = function (r) {
      var t = M.TIPOS[r.tipo] || {};
      return '<div class="uprow" data-row="' + r.i + '">' +
        '<div class="upthumb">' + (r.url ? '<img src="' + r.url + '" alt="">' : I('doc', 26)) + '</div>' +
        '<div class="stack" style="gap:8px;min-width:0"><div class="row between" style="gap:8px"><strong class="small" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(r.f.name || 'imagem colada') + '</strong><span class="small muted">' + M.kb(r.f.size) + '</span></div>' +
        '<div class="upfields"><label class="field small"><span class="row" style="gap:6px;min-height:20px">Tipo' + (r.auto ? '<span class="badge b-ai" title="Imagem em tons de cinza" style="padding:1px 8px">sugerido</span>' : '') + '</span><select class="select" data-k="tipo">' + optT(r.tipo) + '</select></label>' +
        '<label class="field small">Data<input class="input" type="date" data-k="data" value="' + r.data + '" max="' + isoToday() + '"></label>' +
        (!t.doc ? '<label class="field small">Dente(s)<input class="input" data-k="dentes" placeholder="ex.: 36 ou 13 a 23" value="' + esc(r.dentes) + '"></label><label class="field small">Etapa<select class="select" data-k="etapa">' + optE(r.etapa) + '</select></label>' : '') + '</div>' +
        (t.foto ? '<label class="check small"><input type="checkbox" data-k="mkt"' + (r.mkt ? ' checked' : '') + '><span>Paciente assinou o <strong>termo de uso de imagem</strong> e esta foto pode ser usada em divulgação</span></label>' : '') +
        '<p class="small up-err" role="alert" style="color:var(--bad)" hidden></p></div>' +
        '<button class="icon-btn" data-rm="' + r.i + '" aria-label="Remover da lista">' + I('x', 16) + '</button></div>';
    };
    modal('<div class="row between" style="margin-bottom:6px"><h2 style="font-size:20px">' + (docOnly() ? 'Enviar documentos' : 'Enviar imagens') + ' · ' + esc(p.nome.split(' ').slice(0, 2).join(' ')) + '</h2><button class="icon-btn" data-close aria-label="Fechar">' + I('x', 18) + '</button></div>' +
      '<p class="small muted" style="margin-bottom:14px">Confira a classificação de cada arquivo. Ela é usada nos filtros, no odontograma e na comparação antes e depois.</p>' +
      (rows.length > 1 && !docOnly() ? '<div class="card" style="box-shadow:none;padding:12px;margin-bottom:12px"><div class="upfields"><label class="field small">Tipo para todos<select class="select" id="allT"><option value="">—</option>' + optT('') + '</select></label><label class="field small">Dente(s) para todos<input class="input" id="allD" placeholder="ex.: 36"></label><label class="field small">Etapa para todos<select class="select" id="allE"><option value="-">—</option>' + optE('-') + '</select></label><div class="field small" style="justify-content:flex-end"><button class="btn btn-o btn-sm" id="allA" type="button">Aplicar a todos</button></div></div></div>' : '') +
      '<div class="stack" id="uplist" style="gap:10px">' + rows.map(rowHTML).join('') + '</div>' +
      '<div class="row wrap" style="justify-content:flex-end;margin-top:16px"><button class="btn btn-g" data-close>Cancelar</button><button class="btn btn-p" id="upsave">Salvar ' + rows.length + ' arquivo' + (rows.length > 1 ? 's' : '') + '</button></div>',
      function (el, close) {
        el.querySelector('.modal').classList.add('wide');
        var live = rows.slice();
        var redraw = function () {
          el.querySelector('#uplist').innerHTML = live.map(rowHTML).join('');
          el.querySelector('#upsave').textContent = 'Salvar ' + live.length + ' arquivo' + (live.length > 1 ? 's' : '');
          el.querySelector('#upsave').disabled = !live.length;
          wire();
        };
        var wire = function () {
          el.querySelectorAll('[data-row]').forEach(function (rw) {
            var r = live.filter(function (x) { return x.i === +rw.dataset.row; })[0];
            rw.querySelectorAll('[data-k]').forEach(function (inp) {
              inp.addEventListener('change', function () { r[inp.dataset.k] = inp.type === 'checkbox' ? inp.checked : inp.value; if (inp.dataset.k === 'tipo') { r.touched = true; r.auto = false; if (!(M.TIPOS[r.tipo] || {}).foto) r.mkt = false; redraw(); } });
              inp.addEventListener('input', function () { if (inp.type !== 'checkbox') r[inp.dataset.k] = inp.value; });
            });
          });
          el.querySelectorAll('[data-rm]').forEach(function (b) { b.addEventListener('click', function () { live = live.filter(function (x) { return x.i !== +b.dataset.rm; }); if (!live.length) close(); else redraw(); }); });
        };
        wire();
        /* sugere o tipo: imagem em tons de cinza = radiografia (larga = panorâmica) */
        if (!docOnly()) live.forEach(function (r) {
          if (!r.url) return;
          var im = new Image();
          im.onload = function () {
            try {
              var c = document.createElement('canvas'); c.width = c.height = 24; var g = c.getContext('2d'); g.drawImage(im, 0, 0, 24, 24);
              var d = g.getImageData(0, 0, 24, 24).data, sat = 0;
              for (var k = 0; k < d.length; k += 4) sat += Math.max(d[k], d[k + 1], d[k + 2]) - Math.min(d[k], d[k + 1], d[k + 2]);
              if (sat / (d.length / 4) < 12 && r.tipo === defT && !r.touched) { r.tipo = im.naturalWidth / im.naturalHeight > 1.8 ? 'panoramica' : 'periapical'; r.auto = true; redraw(); }
            } catch (e) {}
          };
          im.src = r.url;
        });
        var allA = el.querySelector('#allA');
        if (allA) allA.addEventListener('click', function () {
          var t = el.querySelector('#allT').value, d = el.querySelector('#allD').value.trim(), e = el.querySelector('#allE').value;
          live.forEach(function (r) { if (t) r.tipo = t; if (d) r.dentes = d; if (e !== '-') r.etapa = e; });
          redraw();
        });
        el.querySelector('#upsave').addEventListener('click', function () {
          var b = this; b.disabled = true; b.innerHTML = '<span class="spin"></span>Processando…';
          var ok = 0, fails = [];
          var seq = live.reduce(function (pr, r) {
            return pr.then(function () {
              return M.add(p.id, r.f, { tipo: r.tipo, data: r.data, dentes: (M.TIPOS[r.tipo] || {}).doc ? '' : r.dentes.trim(), etapa: (M.TIPOS[r.tipo] || {}).doc ? '' : r.etapa, mkt: r.mkt, by: R().nome })
                .then(function () { ok++; r.done = true; }, function (err) { fails.push([r, err.message]); });
            });
          }, Promise.resolve());
          seq.then(function () {
            if (ok) audit('Enviou ' + ok + ' ' + (docOnly() ? (ok > 1 ? 'documentos' : 'documento') : (ok > 1 ? 'imagens' : 'imagem')), p.nome);
            rows.forEach(function (r) { if (r.url) URL.revokeObjectURL(r.url); });
            if (!fails.length) { close(); O.toast(ok + ' arquivo' + (ok > 1 ? 's salvos' : ' salvo') + ' no prontuário.'); ptab = 'imagens'; render(); return; }
            live = fails.map(function (x) { return x[0]; }); redraw();
            fails.forEach(function (x) { var e = el.querySelector('[data-row="' + x[0].i + '"] .up-err'); if (e) { e.hidden = false; e.textContent = x[1]; } });
            if (ok) { O.toast(ok + ' salvo(s). Corrija os que falharam ou remova da lista.'); render(); }
          });
        });
      });
  };

  /* visualizador: zoom, arrastar, brilho, contraste, inverter (RX) */
  var viewer = function (p, id) {
    var list = imgsOf(p).filter(function (r) { return r.mime !== 'application/pdf'; }), idx = Math.max(0, list.map(function (r) { return r.id; }).indexOf(id));
    var rec = M.get(id);
    if (rec && rec.mime === 'application/pdf') { window.open(M.url(rec), '_blank', 'noopener'); audit('Abriu documento', p.nome); return; }
    var st = { z: 1, x: 0, y: 0, br: 100, ct: 100, inv: false };
    modal('<div id="vw"></div>', function (el, close) {
      el.querySelector('.modal').classList.add('wide', 'viewer');
      var draw = function () {
        var r = list[idx], t = M.TIPOS[r.tipo] || { nome: r.tipo };
        el.querySelector('#vw').innerHTML =
          '<div class="row between" style="margin-bottom:12px;gap:8px"><div><h2 style="font-size:18px">' + esc(t.nome) + (r.dentes ? ' · dente ' + esc(r.dentes) : '') + '</h2><p class="small muted">' + fmtD(r.data) + (r.etapa ? ' · ' + M.ETAPAS[r.etapa] : '') + ' · ' + (idx + 1) + ' de ' + list.length + '</p></div><button class="icon-btn" data-close aria-label="Fechar">' + I('x', 18) + '</button></div>' +
          '<div class="vgrid"><div class="vstage' + (t.rx ? ' rx' : '') + '" id="vst"><img id="vimg" src="' + M.url(r) + '" alt="' + esc(t.nome) + '" draggable="false">' +
          (list.length > 1 ? '<button class="vnav l icon-btn" data-nav="-1" aria-label="Anterior">' + I('left', 18) + '</button><button class="vnav r icon-btn" data-nav="1" aria-label="Próxima">' + I('right', 18) + '</button>' : '') + '</div>' +
          '<aside class="stack" style="gap:14px">' +
          '<div class="stack" style="gap:8px"><span class="field">Zoom</span><div class="row" style="gap:6px"><button class="icon-btn" data-z="-1" aria-label="Diminuir zoom">−</button><span class="tnum small" id="zl" style="min-width:48px;text-align:center">' + Math.round(st.z * 100) + '%</span><button class="icon-btn" data-z="1" aria-label="Aumentar zoom">+</button><button class="btn btn-g btn-sm" data-z="0">Ajustar</button></div></div>' +
          '<label class="field">Brilho <input type="range" min="40" max="180" value="' + st.br + '" data-f="br"></label>' +
          '<label class="field">Contraste <input type="range" min="40" max="220" value="' + st.ct + '" data-f="ct"></label>' +
          (t.rx ? '<label class="check"><input type="checkbox" data-f="inv"' + (st.inv ? ' checked' : '') + '><span>Inverter (negativo)</span></label>' : '') +
          '<div class="card" style="box-shadow:none;padding:12px"><dl class="small" style="margin:0;display:grid;grid-template-columns:auto 1fr;gap:6px 12px"><dt class="muted">Enviado por</dt><dd style="margin:0">' + esc(r.by || '—') + '</dd><dt class="muted">Arquivo</dt><dd style="margin:0">' + (r.w ? r.w + '×' + r.h + ' px' : '') + (r.size ? ' · ' + M.kb(r.size) : '') + '</dd>' + (r.nota ? '<dt class="muted">Nota</dt><dd style="margin:0">' + esc(r.nota) + '</dd>' : '') + '</dl></div>' +
          ((M.TIPOS[r.tipo] || {}).foto ? '<label class="check small"><input type="checkbox" id="vmkt"' + (r.mkt ? ' checked' : '') + (r.exemplo ? ' disabled' : '') + '><span>Termo de uso de imagem assinado · pode ir para divulgação</span></label>' : '') +
          '<div class="row wrap" style="gap:8px"><button class="btn btn-o btn-sm" data-act="vdl">' + I('download', 16) + 'Baixar</button>' + (r.exemplo ? '' : '<button class="btn btn-g btn-sm" data-act="varq" style="color:var(--' + (r.arquivada ? 'ok' : 'bad') + ')">' + (r.arquivada ? 'Restaurar' : 'Arquivar') + '</button>') + '</div>' +
          '<p class="small muted">Imagens não são apagadas: o prontuário é guardado por 20 anos (CFO). Arquivar só tira da lista.</p></aside></div>';
        apply(); wireV();
      };
      var apply = function () {
        var im = el.querySelector('#vimg'); if (!im) return;
        im.style.transform = 'translate(' + st.x + 'px,' + st.y + 'px) scale(' + st.z + ')';
        im.style.filter = 'brightness(' + st.br + '%) contrast(' + st.ct + '%)' + (st.inv ? ' invert(1)' : '');
        var zl = el.querySelector('#zl'); if (zl) zl.textContent = Math.round(st.z * 100) + '%';
        el.querySelector('#vst').style.cursor = st.z > 1 ? 'grab' : 'zoom-in';
      };
      var go = function (d) { idx = (idx + d + list.length) % list.length; st.z = 1; st.x = st.y = 0; audit('Visualizou imagem', p.nome); draw(); };
      var wireV = function () {
        el.querySelectorAll('[data-nav]').forEach(function (b) { b.addEventListener('click', function () { go(+b.dataset.nav); }); });
        el.querySelectorAll('[data-z]').forEach(function (b) { b.addEventListener('click', function () { var v = +b.dataset.z; if (!v) { st.z = 1; st.x = st.y = 0; } else st.z = Math.min(6, Math.max(1, st.z + v * .5)); if (st.z === 1) { st.x = st.y = 0; } apply(); }); });
        el.querySelectorAll('[data-f]').forEach(function (i) { i.addEventListener('input', function () { st[i.dataset.f] = i.type === 'checkbox' ? i.checked : +i.value; apply(); }); i.addEventListener('change', function () { st[i.dataset.f] = i.type === 'checkbox' ? i.checked : +i.value; apply(); }); });
        var mk = el.querySelector('#vmkt');
        if (mk) mk.addEventListener('change', function () { M.update(list[idx].id, { mkt: mk.checked }); audit(mk.checked ? 'Autorizou imagem para divulgação' : 'Retirou autorização de divulgação', p.nome); O.toast(mk.checked ? 'Marcada como autorizada para divulgação.' : 'Autorização de divulgação retirada.'); });
        var vdl = el.querySelector('[data-act="vdl"]');
        vdl.addEventListener('click', function () { var r = list[idx], a = document.createElement('a'); a.href = M.url(r); a.download = (p.nome.split(' ')[0] + '-' + r.tipo + '-' + r.data + '.jpg').toLowerCase(); document.body.appendChild(a); a.click(); a.remove(); audit('Baixou imagem', p.nome); });
        var va = el.querySelector('[data-act="varq"]');
        if (va) va.addEventListener('click', function () { var r = list[idx]; M.update(r.id, { arquivada: !r.arquivada }); audit(r.arquivada ? 'Arquivou imagem' : 'Restaurou imagem', p.nome); O.toast(r.arquivada ? 'Imagem arquivada. Continua no prontuário.' : 'Imagem restaurada.'); close(); render(); });
        var stg = el.querySelector('#vst'), drag = null;
        stg.addEventListener('wheel', function (e) { e.preventDefault(); st.z = Math.min(6, Math.max(1, st.z + (e.deltaY < 0 ? .25 : -.25))); if (st.z === 1) st.x = st.y = 0; apply(); }, { passive: false });
        stg.addEventListener('dblclick', function () { st.z = st.z > 1 ? 1 : 2.5; st.x = st.y = 0; apply(); });
        stg.addEventListener('pointerdown', function (e) { if (st.z <= 1 || e.target.closest('button')) return; drag = { x: e.clientX - st.x, y: e.clientY - st.y }; stg.setPointerCapture(e.pointerId); stg.style.cursor = 'grabbing'; });
        stg.addEventListener('pointermove', function (e) { if (!drag) return; st.x = e.clientX - drag.x; st.y = e.clientY - drag.y; apply(); });
        stg.addEventListener('pointerup', function () { drag = null; apply(); });
      };
      var key = function (e) { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
      document.addEventListener('keydown', key);
      el.addEventListener('remove', function () { document.removeEventListener('keydown', key); });
      audit('Visualizou imagem', p.nome);
      draw();
    });
  };

  /* comparação antes/depois de duas imagens */
  var compare = function (p) {
    var a = imgSel.map(M.get).filter(Boolean).sort(function (x, y) { return x.data < y.data ? -1 : 1; });
    if (a.length !== 2) return;
    var mode = 'slide', pos = 50;
    modal('<div id="cmpw"></div>', function (el) {
      el.querySelector('.modal').classList.add('wide');
      var lbl = function (r) { return fmtD(r.data) + (r.etapa ? ' · ' + M.ETAPAS[r.etapa] : ''); };
      var draw = function () {
        el.querySelector('#cmpw').innerHTML = '<div class="row between wrap" style="margin-bottom:12px;gap:10px"><h2 style="font-size:18px">Comparar · ' + esc(p.nome.split(' ').slice(0, 2).join(' ')) + '</h2><div class="row" style="gap:8px"><div class="seg"><button data-m="slide" aria-pressed="' + (mode === 'slide') + '">Deslizar</button><button data-m="side" aria-pressed="' + (mode === 'side') + '">Lado a lado</button></div><button class="icon-btn" data-close aria-label="Fechar">' + I('x', 18) + '</button></div></div>' +
          (mode === 'slide'
            ? '<div class="cmp" style="aspect-ratio:' + (a[1].w || 4) + '/' + (a[1].h || 3) + '"><img src="' + M.url(a[0]) + '" alt="' + lbl(a[0]) + '"><div class="cmp-after" style="clip-path:inset(0 0 0 ' + pos + '%)"><img src="' + M.url(a[1]) + '" alt="' + lbl(a[1]) + '"></div><span class="cmp-tag" style="left:12px">' + lbl(a[0]) + '</span><span class="cmp-tag" style="right:12px">' + lbl(a[1]) + '</span><div class="cmp-line" style="left:' + pos + '%"><span>' + I('left', 14) + I('right', 14) + '</span></div><input type="range" min="0" max="100" step=".5" value="' + pos + '" aria-label="Comparar: arraste para os lados" class="cmp-range"></div>'
            : '<div class="grid g2" style="gap:10px">' + a.map(function (r) { return '<figure style="margin:0"><img src="' + M.url(r) + '" alt="' + lbl(r) + '" style="width:100%;border-radius:12px;display:block;background:#000"><figcaption class="small muted" style="margin-top:6px">' + lbl(r) + '</figcaption></figure>'; }).join('') + '</div>') +
          '<p class="small muted" style="margin-top:10px">' + esc((M.TIPOS[a[0].tipo] || {}).nome || '') + (a[0].dentes ? ' · dente ' + esc(a[0].dentes) : '') + ' · as imagens precisam ter o mesmo ângulo para a comparação ficar fiel.</p>';
        el.querySelectorAll('[data-m]').forEach(function (b) { b.addEventListener('click', function () { mode = b.dataset.m; draw(); }); });
        var rg = el.querySelector('.cmp-range');
        if (rg) rg.addEventListener('input', function () { pos = +rg.value; el.querySelector('.cmp-after').style.clipPath = 'inset(0 0 0 ' + pos + '%)'; el.querySelector('.cmp-line').style.left = pos + '%'; });
      };
      audit('Comparou imagens', p.nome);
      draw();
    });
  };

  /* ================= cadastro de novo paciente ================= */
  var cpfOk = function (v) {
    var c = String(v).replace(/\D/g, '');
    if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
    var s = 0, i; for (i = 0; i < 9; i++) s += +c[i] * (10 - i);
    var d1 = (s * 10) % 11 % 10; if (d1 !== +c[9]) return false;
    s = 0; for (i = 0; i < 10; i++) s += +c[i] * (11 - i);
    return (s * 10) % 11 % 10 === +c[10];
  };
  var maskCPF = function (v) { var c = v.replace(/\D/g, '').slice(0, 11); return c.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3').replace(/(\d{3})\.(\d{3})\.(\d{3})(\d{1,2})$/, '$1.$2.$3-$4'); };
  var maskTel = function (v) { var c = v.replace(/\D/g, '').slice(0, 11); if (c.length <= 2) return c ? '(' + c : ''; if (c.length <= 6) return '(' + c.slice(0, 2) + ') ' + c.slice(2); if (c.length <= 10) return '(' + c.slice(0, 2) + ') ' + c.slice(2, 6) + '-' + c.slice(6); return '(' + c.slice(0, 2) + ') ' + c.slice(2, 7) + '-' + c.slice(7); };
  var ageOf = function (iso) { if (!iso) return null; var b = new Date(iso + 'T12:00:00'), t = new Date(), a = t.getFullYear() - b.getFullYear(); if (t.getMonth() < b.getMonth() || (t.getMonth() === b.getMonth() && t.getDate() < b.getDate())) a--; return a; };

  var newPatient = function (prefill, after) {
    prefill = prefill || {};
    var CONV = ['Particular', 'Amil Dental', 'Bradesco Dental', 'OdontoPrev', 'SulAmérica Odonto', 'Unimed Odonto'];
    var ORIG = ['Indicação', 'Google', 'Instagram', 'Site (agenda online)', 'Passou na frente', 'Outro'];
    var foto = null;
    modal('<div class="row between" style="margin-bottom:4px"><h2 style="font-size:20px">Novo paciente</h2><button class="icon-btn" data-close aria-label="Fechar">' + I('x', 18) + '</button></div>' +
      '<p class="small muted" style="margin-bottom:16px">Campos com * são obrigatórios. O resto o paciente pode completar pelo link da ficha.</p>' +
      '<form id="np" class="stack" style="gap:18px" novalidate>' +
      '<div class="row" style="gap:14px;align-items:center"><label class="avpick" title="Foto do paciente"><span id="npav" class="av lg">' + I('user', 22) + '</span><input type="file" accept="image/*" id="npfoto" hidden><span class="small">Foto</span></label>' +
      '<label class="field" style="flex:1">Nome completo *<input class="input" id="npnome" autocomplete="off" value="' + esc(prefill.nome || '') + '" required></label></div>' +
      '<div class="grid g3" style="gap:12px"><label class="field">CPF *<input class="input" id="npcpf" inputmode="numeric" placeholder="000.000.000-00" required></label>' +
      '<label class="field">Nascimento *<input class="input" type="date" id="npnasc" max="' + isoToday() + '" required></label>' +
      '<label class="field">WhatsApp *<input class="input" id="nptel" inputmode="tel" placeholder="(81) 9 0000-0000" required></label></div>' +
      '<div class="grid g3" style="gap:12px"><label class="field">E-mail<input class="input" type="email" id="npmail" placeholder="opcional"></label>' +
      '<label class="field">Convênio<select class="select" id="npconv">' + CONV.map(function (c) { return '<option>' + c + '</option>'; }).join('') + '</select></label>' +
      '<label class="field" id="npcartw" hidden>Nº da carteirinha<input class="input" id="npcart"></label>' +
      '<label class="field">Como conheceu a clínica<select class="select" id="nporig">' + ORIG.map(function (c) { return '<option>' + c + '</option>'; }).join('') + '</select></label></div>' +
      '<fieldset id="npresp" class="card" style="box-shadow:none;margin:0;padding:14px" hidden><legend class="field" style="padding:0 6px">Responsável legal (paciente menor de 18 anos) *</legend><div class="grid g3" style="gap:12px"><label class="field">Nome *<input class="input" id="nprn"></label><label class="field">CPF *<input class="input" id="nprc" inputmode="numeric" placeholder="000.000.000-00"></label><label class="field">Parentesco *<select class="select" id="nprp"><option value="">Escolha</option><option>Mãe</option><option>Pai</option><option>Avó/Avô</option><option>Tutor(a) legal</option></select></label></div></fieldset>' +
      '<fieldset style="border:0;padding:0;margin:0" class="stack"><legend class="field" style="margin-bottom:8px">Alertas de saúde já informados</legend><div class="row wrap" style="gap:8px">' +
      [['alergia', 'Alergia'], ['anticoag', 'Anticoagulante'], ['diabetes', 'Diabetes'], ['hipert', 'Hipertensão'], ['gestante', 'Gestante'], ['fumante', 'Fumante']].map(function (a) { return '<label class="chip" style="display:inline-flex;align-items:center;gap:8px;cursor:pointer"><input type="checkbox" data-al="' + a[0] + '" style="accent-color:var(--primary)">' + a[1] + '</label>'; }).join('') + '</div>' +
      '<input class="input" id="npalq" placeholder="Alergia a quê? (ex.: dipirona, látex)" hidden style="max-width:420px"></fieldset>' +
      '<div class="stack" style="gap:10px"><label class="check"><input type="checkbox" id="nplgpd"><span>O paciente (ou responsável) autorizou o uso dos dados para o atendimento, conforme a LGPD. *</span></label>' +
      '<label class="check"><input type="checkbox" id="nplink" checked><span>Enviar no WhatsApp o link da ficha de saúde e do portal do paciente</span></label></div>' +
      '<p class="small" id="nperr" role="alert" style="color:var(--bad)" hidden></p><p class="small" id="npdup" role="status" hidden></p>' +
      '<div class="row wrap" style="justify-content:flex-end"><button type="button" class="btn btn-g" data-close>Cancelar</button><button type="submit" class="btn btn-o" data-then="ficha">Salvar</button><button type="submit" class="btn btn-p" data-then="agendar">Salvar e agendar</button></div></form>',
      function (el, close) {
        el.querySelector('.modal').classList.add('wide');
        var $ = function (s) { return el.querySelector(s); };
        var cpf = $('#npcpf'), tel = $('#nptel'), nasc = $('#npnasc'), conv = $('#npconv'), rc = $('#nprc');
        cpf.addEventListener('input', function () { cpf.value = maskCPF(cpf.value); dup(); });
        rc.addEventListener('input', function () { rc.value = maskCPF(rc.value); });
        tel.addEventListener('input', function () { tel.value = maskTel(tel.value); dup(); });
        nasc.addEventListener('change', function () { var a = ageOf(nasc.value); $('#npresp').hidden = !(a !== null && a < 18); });
        conv.addEventListener('change', function () { $('#npcartw').hidden = conv.value === 'Particular'; });
        el.querySelector('[data-al="alergia"]').addEventListener('change', function () { $('#npalq').hidden = !this.checked; if (this.checked) $('#npalq').focus(); });
        $('#npfoto').addEventListener('change', function () { var f = this.files[0]; if (!f) return; foto = f; $('#npav').outerHTML = '<img id="npav" class="av lg" alt="" style="object-fit:cover;padding:0" src="' + URL.createObjectURL(f) + '">'; });
        var dup = function () {
          var c = cpf.value.replace(/\D/g, ''), t = tel.value.replace(/\D/g, ''), hit = null;
          PACS.forEach(function (p) { if ((c.length === 11 && p.cpf && p.cpf.replace(/\D/g, '') === c) || (t.length >= 10 && p.tel.replace(/\D/g, '') === t)) hit = p; });
          var d = $('#npdup');
          if (hit) { d.hidden = false; d.innerHTML = '<span class="badge b-warn">' + I('alert', 12) + 'Possível duplicado</span> Já existe <a href="#pacientes/' + hit.id + '" data-close>' + esc(hit.nome) + '</a> com este ' + (c.length === 11 && hit.cpf && hit.cpf.replace(/\D/g, '') === c ? 'CPF' : 'telefone') + '.'; }
          else d.hidden = true;
          return hit;
        };
        var then = 'ficha';
        el.querySelectorAll('[data-then]').forEach(function (b) { b.addEventListener('click', function () { then = b.dataset.then; }); });
        $('#np').addEventListener('submit', function (e) {
          e.preventDefault();
          var err = [], nome = $('#npnome').value.trim().replace(/\s+/g, ' '), age = ageOf(nasc.value), c = cpf.value.replace(/\D/g, '');
          var mark = function (sel, bad) { $(sel).setAttribute('aria-invalid', bad ? 'true' : 'false'); $(sel).style.borderColor = bad ? 'var(--bad)' : ''; };
          mark('#npnome', nome.split(' ').length < 2); if (nome.split(' ').length < 2) err.push('nome e sobrenome');
          mark('#npcpf', !cpfOk(c)); if (!cpfOk(c)) err.push('CPF válido');
          mark('#npnasc', age === null || age > 120); if (age === null || age > 120) err.push('data de nascimento');
          mark('#nptel', tel.value.replace(/\D/g, '').length < 10); if (tel.value.replace(/\D/g, '').length < 10) err.push('WhatsApp com DDD');
          if (age !== null && age < 18) {
            var rn = $('#nprn').value.trim(), rcv = rc.value.replace(/\D/g, ''), rp = $('#nprp').value;
            mark('#nprn', rn.split(' ').length < 2); mark('#nprc', !cpfOk(rcv)); mark('#nprp', !rp);
            if (rn.split(' ').length < 2 || !cpfOk(rcv) || !rp) err.push('dados do responsável legal');
          }
          if (!$('#nplgpd').checked) err.push('autorização LGPD');
          var dp = dup();
          if (dp && dp.cpf && dp.cpf.replace(/\D/g, '') === c) err.push('CPF diferente (este já está cadastrado)');
          var box = $('#nperr');
          if (err.length) { box.hidden = false; box.textContent = 'Falta preencher: ' + err.join(', ') + '.'; var f = el.querySelector('[aria-invalid="true"]'); if (f) f.focus(); return; }
          var al = [];
          if (el.querySelector('[data-al="alergia"]').checked) al.push('Alergia: ' + ($('#npalq').value.trim() || 'a confirmar'));
          if (el.querySelector('[data-al="anticoag"]').checked) al.push('Anticoagulante');
          if (el.querySelector('[data-al="diabetes"]').checked) al.push('Diabetes');
          if (el.querySelector('[data-al="hipert"]').checked) al.push('Hipertenso');
          if (el.querySelector('[data-al="gestante"]').checked) al.push('Gestante');
          if (el.querySelector('[data-al="fumante"]').checked) al.push('Fumante');
          var resp = age < 18 ? $('#nprn').value.trim() + ' (' + $('#nprp').value.toLowerCase() + ')' : '';
          if (resp) al.unshift('Menor: resp. ' + $('#nprn').value.trim());
          var np = {
            id: PACS.reduce(function (m, p) { return Math.max(m, p.id); }, 0) + 1, nome: nome, idade: age, tel: tel.value, conv: conv.value, origem: $('#nporig').value,
            ult: null, alertas: al, saldo: 0, retorno: 0, novo: true, cpf: maskCPF(c), nasc: nasc.value, email: $('#npmail').value.trim(), cart: $('#npcart').value.trim(), resp: resp, desde: new Date().getFullYear()
          };
          PACS.push(np); S.newPacs = (S.newPacs || []).concat([np]); save();
          audit('Cadastrou paciente', np.nome);
          var done = function () {
            close();
            O.toast(np.nome.split(' ')[0] + ' cadastrad' + (/a$/.test(np.nome.split(' ')[0]) ? 'a' : 'o') + '.' + ($('#nplink').checked ? ' Link da ficha enviado no WhatsApp.' : ''));
            if (after) { after(np); return; }
            if (then === 'agendar') { ptab = 'resumo'; location.hash = '#pacientes/' + np.id; setTimeout(function () { newAppt({ p: np.nome }); }, 60); }
            else { ptab = 'resumo'; location.hash = '#pacientes/' + np.id; }
          };
          if (foto) M.setAvatar(np.id, foto).then(done, done); else done();
        });
        $('#npnome').focus();
      });
  };

  /* orçamentos: funil com arrastar e soltar */
  pages.orcamentos = function () {
    var r = R(), list = ORC.filter(function (o) { return !r.own || o.d === r.own; });
    var colOf = function (o) { return S.orc.filter(function (x) { return x.id === o.id; })[0].col; };
    var tot = function (c) { return list.filter(function (o) { return colOf(o) === c; }).reduce(function (s, o) { return s + o.v; }, 0); };
    var apr = tot('apr'), all = list.reduce(function (s, o) { return s + o.v; }, 0);
    var recp = S.role === 'recepcao';
    return ph('Orçamentos', 'Arraste os cartões entre as etapas', recp ? '' : '<div class="row wrap"><span class="badge b-ok">Aprovados: ' + brl(apr) + '</span><span class="badge b-neutral">Conversão: ' + Math.round(apr / all * 100) + '%</span></div>') +
      '<div class="kanban">' + COLS.map(function (c) {
        var cards = list.filter(function (o) { return colOf(o) === c[0]; });
        return '<section class="col" data-col="' + c[0] + '" aria-label="' + c[1] + '"><h3><span>' + c[1] + ' <span class="muted">(' + cards.length + ')</span></span>' + (recp ? '' : '<span class="small tnum muted">' + brl(tot(c[0])) + '</span>') + '</h3>' +
          cards.map(function (o) {
            var p = pac(o.p);
            return '<article class="kcard" draggable="true" data-orc="' + o.id + '" tabindex="0" aria-label="' + esc(p.nome + ', ' + o.t + ', ' + brl(o.v)) + '"><div class="row between"><strong style="font-size:14px">' + esc(p.nome) + '</strong>' + (c[0] === 'neg' && o.dias >= 7 ? '<span class="badge b-warn">' + o.dias + ' d parado</span>' : '') + '</div><span class="small muted">' + esc(o.t) + ' · ' + dent(o.d).curto + '</span><strong class="tnum">' + brl(o.v) + '</strong>' +
              (o.ai && c[0] !== 'apr' && c[0] !== 'perd' ? '<div class="ai-box" style="padding:10px 12px"><div class="ai-h" style="font-size:12px;margin-bottom:4px">' + I('spark', 14) + 'Sugestão</div><p class="small">' + esc(o.ai) + '</p><button class="btn btn-ai btn-sm" style="margin-top:8px" data-fu="' + o.id + '">Revisar mensagem</button></div>' : '') +
              (o.motivo && c[0] === 'perd' ? '<span class="small muted">Motivo: ' + o.motivo + '</span>' : '') +
              '<div class="row" style="gap:6px" aria-label="Mover"><button class="btn btn-g btn-sm" data-mv="' + o.id + '|-1" aria-label="Voltar etapa">' + I('left', 14) + '</button><button class="btn btn-g btn-sm" data-mv="' + o.id + '|1" aria-label="Avançar etapa">' + I('right', 14) + '</button></div></article>';
          }).join('') + '</section>';
      }).join('') + '</div>';
  };

  /* ================= faturamento (bruto e líquido) ================= */
  /* Tabela de procedimentos (particular). Convênio: valor da tabela da operadora (aqui, 60% do particular). */
  var PROC = [
    ['implante', 'Implantes', 2400, /implante/i],
    ['canal', 'Canais', 650, /canal/i],
    ['protese', 'Próteses e coroas', 900, /prótese|protese|coroa|moldagem/i],
    ['clareamento', 'Clareamentos', 750, /clarea/i],
    ['restauracao', 'Restaurações', 340, /restaura/i],
    ['limpeza', 'Limpezas', 220, /limpeza|profilax/i],
    ['avaliacao', 'Avaliações', 150, /avalia/i],
    ['orto', 'Ortodontia (manutenções)', 280, /aparelho|alinhador|documenta|ortod/i],
    ['outros', 'Outros procedimentos', 180, /./]
  ];
  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var catOf = function (proc) { return PROC.filter(function (c) { return c[3].test(proc); })[0]; };
  var CONV_FATOR = .6;
  var atd = function (a) {
    var p = pac(a.p), c = catOf(a.proc), conv = p.conv !== 'Particular';
    return { cat: c[0], catNome: c[1], tabela: c[2], conv: conv, operadora: conv ? p.conv : '', valor: Math.round(c[2] * (conv ? CONV_FATOR : 1)) };
  };
  var payKey = function (a) { return a.d + '|' + a.h; };
  if (!S.pay) S.pay = { 'hb|08:40': { forma: 'Pix', hora: '09:18', por: 'Juliana Melo' }, 'hb|08:00': { forma: 'Convênio', guia: 'BD-2026-55812', hora: '08:44', por: 'Juliana Melo' }, 'tp|08:00': { forma: 'Convênio', guia: 'OP-77120394', hora: '08:41', por: 'Juliana Melo' } };
  var liqPct = function () { return +(S.liqPct || 0); };
  var liq = function (v) { return Math.round(v * (1 - liqPct() / 100) * 100) / 100; };
  var liqNote = function () { return S.liqSet ? 'Líquido = bruto − ' + String(liqPct()).replace('.', ',') + '% de descontos definidos pelo gestor.' : 'Líquido igual ao bruto até o gestor definir os descontos.'; };

  /* histórico de demonstração: gerado de forma fixa por dentista e data */
  var PERFIL = { hb: { limpeza: [2, 4], restauracao: [1, 3], clareamento: [0, 1], avaliacao: [1, 2] }, rm: { orto: [3, 6], avaliacao: [0, 2] }, ca: { implante: [0, 1], protese: [1, 2], avaliacao: [0, 1] }, tp: { canal: [1, 3], outros: [1, 2], limpeza: [0, 1] } };
  var seeded = function (str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h += 0x6D2B79F5; var t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  var isoD = function (d) { return d.getFullYear() + '-' + O.pad(d.getMonth() + 1) + '-' + O.pad(d.getDate()); };
  var priceOf = function (k) { return PROC.filter(function (c) { return c[0] === k; })[0][2]; };
  /* produção de um dentista num dia: {cat: {n, v}} */
  var dayProd = function (did, d) {
    var out = {};
    var add = function (k, n, v) { out[k] = out[k] || { n: 0, v: 0 }; out[k].n += n; out[k].v += v; };
    if (isoD(d) === isoD(O.today())) {
      AG.filter(function (a) { return a.d === did && a.st === 'done' && !a.block; }).forEach(function (a) { var x = atd(a); add(x.cat, 1, x.valor); });
      return out;
    }
    if (d.getDay() === 0) return out;
    var r = seeded(did + isoD(d)), pf = PERFIL[did], half = d.getDay() === 6;
    Object.keys(pf).forEach(function (k) { var n = pf[k][0] + Math.floor(r() * (pf[k][1] - pf[k][0] + 1)); if (half) n = Math.floor(n / 2); if (n) add(k, n, n * priceOf(k) * (r() < .25 ? CONV_FATOR : 1)); });
    return out;
  };
  var range = function (per) {
    var t = O.today(), from = t, to = t;
    if (per === '7d') from = O.addDays(t, -6);
    if (per === 'mes') from = new Date(t.getFullYear(), t.getMonth(), 1, 12);
    if (per === 'mesant') { from = new Date(t.getFullYear(), t.getMonth() - 1, 1, 12); to = new Date(t.getFullYear(), t.getMonth(), 0, 12); }
    return [from, to];
  };
  var perLabel = function (per) {
    var t = O.today(), rg = range(per);
    return { hoje: 'Hoje, ' + O.dm(t), '7d': 'Últimos 7 dias', mes: MESES[t.getMonth()].replace(/^./, function (c) { return c.toUpperCase(); }) + ' (até hoje)', mesant: MESES[rg[0].getMonth()].replace(/^./, function (c) { return c.toUpperCase(); }) + ' de ' + rg[0].getFullYear() }[per];
  };
  var prodOf = function (did, per) {
    var rg = range(per), d = new Date(rg[0]), tot = { cats: {}, n: 0, v: 0 };
    while (d <= rg[1]) {
      var dp = dayProd(did, d);
      Object.keys(dp).forEach(function (k) { tot.cats[k] = tot.cats[k] || { n: 0, v: 0 }; tot.cats[k].n += dp[k].n; tot.cats[k].v += dp[k].v; tot.n += dp[k].n; tot.v += dp[k].v; });
      d = O.addDays(d, 1);
    }
    return tot;
  };

  var fatPer = 'hoje';
  pages.faturamento = function () {
    var r = R(), own = r.own, gestor = S.role === 'gestor';
    var ds = own ? DENTS.filter(function (d) { return d.id === own; }) : DENTS;
    var rows = ds.map(function (d) { return { d: d, p: prodOf(d.id, fatPer) }; });
    var tot = rows.reduce(function (a, x) { a.n += x.p.n; a.v += x.p.v; Object.keys(x.p.cats).forEach(function (k) { a.cats[k] = a.cats[k] || { n: 0, v: 0 }; a.cats[k].n += x.p.cats[k].n; a.cats[k].v += x.p.cats[k].v; }); return a; }, { n: 0, v: 0, cats: {} });
    var kpi = function (l, v, s) { return '<section class="card kpi"><span class="small muted">' + l + '</span><span class="v tnum">' + v + '</span><span class="d muted" style="font-weight:500">' + s + '</span></section>'; };
    var cn = function (p, k) { return p.cats[k] ? p.cats[k].n : 0; };
    var hojeList = fatPer === 'hoje' ? AG.filter(function (a) { return a.st === 'done' && !a.block && (!own || a.d === own); }).sort(function (a, b) { return a.h < b.h ? -1 : 1; }) : [];
    return ph('Faturamento', gestor ? 'Visão geral da clínica · todos os dentistas' : 'Sua visão individual · ' + r.nome,
      '<div class="seg" role="group" aria-label="Período">' + [['hoje', 'Hoje'], ['7d', '7 dias'], ['mes', 'Este mês'], ['mesant', 'Mês anterior']].map(function (x) { return '<button data-per="' + x[0] + '" aria-pressed="' + (fatPer === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>') +
      '<p class="small muted" style="margin:-8px 0 14px">' + perLabel(fatPer) + ' · ' + I('lock', 12) + ' ' + (gestor ? 'visível só para o gestor' : 'visível só para você e para o gestor') + '</p>' +
      '<div class="grid g4" style="margin-bottom:16px">' +
      kpi('Faturamento bruto', brl(tot.v), 'valor total dos atendimentos') +
      kpi('Faturamento líquido', brl(liq(tot.v)), liqNote()) +
      kpi('Atendimentos realizados', tot.n, gestor ? ds.length + ' dentistas' : 'procedimentos concluídos') +
      kpi('Ticket médio', tot.n ? brl(tot.v / tot.n) : '—', 'bruto por atendimento') + '</div>' +
      (gestor
        ? '<section class="card" style="margin-bottom:16px"><div class="card-h"><h3>Por dentista</h3><span class="small muted">' + perLabel(fatPer) + '</span></div><div class="table-wrap" style="box-shadow:none"><table><thead><tr><th>Dentista</th><th>Limpezas</th><th>Restaurações</th><th>Canais</th><th>Implantes</th><th>Outros</th><th>Atend.</th><th>Bruto</th><th>Líquido</th></tr></thead><tbody>' +
          rows.map(function (x) {
            var outros = x.p.n - cn(x.p, 'limpeza') - cn(x.p, 'restauracao') - cn(x.p, 'canal') - cn(x.p, 'implante');
            return '<tr><td><span class="row" style="gap:10px"><span class="av">' + O.initials(x.d.nome) + '</span><span><strong style="display:block">' + x.d.curto + '</strong><span class="small muted">' + x.d.esp + '</span></span></span></td><td class="tnum">' + cn(x.p, 'limpeza') + '</td><td class="tnum">' + cn(x.p, 'restauracao') + '</td><td class="tnum">' + cn(x.p, 'canal') + '</td><td class="tnum">' + cn(x.p, 'implante') + '</td><td class="tnum">' + outros + '</td><td class="tnum">' + x.p.n + '</td><td class="tnum"><strong>' + brl(x.p.v) + '</strong></td><td class="tnum">' + brl(liq(x.p.v)) + '</td></tr>';
          }).join('') +
          '<tr style="background:var(--soft2)"><td><strong>Total da clínica</strong></td><td class="tnum">' + cn(tot, 'limpeza') + '</td><td class="tnum">' + cn(tot, 'restauracao') + '</td><td class="tnum">' + cn(tot, 'canal') + '</td><td class="tnum">' + cn(tot, 'implante') + '</td><td class="tnum">' + (tot.n - cn(tot, 'limpeza') - cn(tot, 'restauracao') - cn(tot, 'canal') - cn(tot, 'implante')) + '</td><td class="tnum"><strong>' + tot.n + '</strong></td><td class="tnum"><strong>' + brl(tot.v) + '</strong></td><td class="tnum"><strong>' + brl(liq(tot.v)) + '</strong></td></tr>' +
          '</tbody></table></div>' +
          (tot.v ? '<div class="stack" style="gap:8px;margin-top:14px">' + rows.map(function (x) { var pc = Math.round(x.p.v / tot.v * 100); return '<div class="stack" style="gap:4px"><div class="row between small"><span>' + x.d.curto + '</span><strong class="tnum">' + pc + '%</strong></div><div class="bar"><i style="width:' + pc + '%"></i></div></div>'; }).join('') + '</div>' : '') + '</section>'
        : '') +
      '<div class="grid" style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:16px" id="fatgrid">' +
      '<section class="card"><div class="card-h"><h3>Por procedimento</h3><span class="small muted">' + (gestor ? 'clínica' : 'seus atendimentos') + '</span></div><div class="table-wrap" style="box-shadow:none"><table><thead><tr><th>Procedimento</th><th>Qtd.</th><th>Bruto</th><th>Líquido</th></tr></thead><tbody>' +
      (Object.keys(tot.cats).length ? PROC.filter(function (c) { return tot.cats[c[0]]; }).map(function (c) { var x = tot.cats[c[0]]; return '<tr><td>' + c[1] + '</td><td class="tnum">' + x.n + '</td><td class="tnum">' + brl(x.v) + '</td><td class="tnum">' + brl(liq(x.v)) + '</td></tr>'; }).join('') : '<tr><td colspan="4" class="muted">Nenhum atendimento concluído neste período.</td></tr>') +
      '</tbody></table></div><p class="small muted" style="margin-top:10px">' + liqNote() + '</p></section>' +
      (fatPer === 'hoje'
        ? '<section class="card"><div class="card-h"><h3>Atendimentos concluídos hoje</h3><span class="small muted">' + hojeList.length + '</span></div><div class="stack" style="gap:8px">' +
          (hojeList.length ? hojeList.map(function (a) { var x = atd(a), p = pac(a.p), pg = S.pay[payKey(a)]; return '<div class="row between" style="gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:12px"><span style="min-width:0"><strong style="font-size:14px;display:block">' + a.h + ' · ' + esc(p.nome) + '</strong><span class="small muted">' + esc(a.proc) + (gestor ? ' · ' + dent(a.d).curto : '') + ' · ' + (x.conv ? x.operadora : 'Particular') + '</span></span><span class="stack" style="gap:4px;align-items:flex-end"><strong class="tnum">' + brl(x.valor) + '</strong>' + (pg ? '<span class="badge b-ok">' + (pg.forma === 'Convênio' ? 'Guia registrada' : 'Pago · ' + pg.forma) + '</span>' : '<span class="badge b-warn">A receber</span>') + '</span></div>'; }).join('') : '<p class="small muted">Nenhum atendimento concluído ainda hoje.</p>') + '</div></section>'
        : '<section class="card"><div class="card-h"><h3>Como é calculado</h3></div><ul class="small muted" style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px"><li><strong>Bruto:</strong> valor total dos atendimentos concluídos (tabela particular ou tabela do convênio).</li><li><strong>Líquido:</strong> bruto menos os descontos definidos pelo gestor em Configurações.</li><li>Faltas e consultas canceladas não entram.</li></ul></section>') +
      '</div>';
  };

  /* recebimentos (recepção e gestor): valor de cada atendimento, sem totais */
  var cxF = 'pend';
  pages.caixa = function () {
    var list = AG.filter(function (a) { return !a.block && (a.st === 'done' || a.st === 'att' || a.st === 'chk'); }).sort(function (a, b) { return a.h < b.h ? -1 : 1; });
    var pend = list.filter(function (a) { return !S.pay[payKey(a)]; });
    var show = cxF === 'pend' ? pend : cxF === 'pago' ? list.filter(function (a) { return S.pay[payKey(a)]; }) : list;
    var atrasos = REC.filter(function (x) { return x.st === 'atraso' && !(S.payRec || {})[x.p + x.desc]; });
    var stA = { done: ['Atendido', 'b-neutral'], att: ['Em atendimento', 'b-ai'], chk: ['Aguardando atendimento', 'b-info'] };
    return ph('Recebimentos', 'Atendimentos de hoje · valor de cada atendimento',
      '<div class="seg" role="group" aria-label="Filtro">' + [['pend', 'A receber (' + pend.length + ')'], ['pago', 'Recebidos'], ['todos', 'Todos']].map(function (x) { return '<button data-cx="' + x[0] + '" aria-pressed="' + (cxF === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>') +
      '<div class="table-wrap"><table><thead><tr><th>Horário</th><th>Paciente</th><th>Atendimento</th><th>Pagamento</th><th>Valor</th><th>Situação</th><th></th></tr></thead><tbody>' +
      (show.length ? show.map(function (a) {
        var p = pac(a.p), x = atd(a), pg = S.pay[payKey(a)], s = stA[a.st];
        return '<tr><td class="tnum">' + a.h + '</td><td><span class="row" style="gap:10px">' + avHTML(p) + '<strong>' + esc(p.nome) + '</strong></span></td><td>' + esc(a.proc) + '<br><span class="small muted">' + dent(a.d).curto + ' · <span class="badge ' + s[1] + '" style="padding:1px 8px">' + s[0] + '</span></span></td><td>' + (x.conv ? '<span class="badge b-info">Plano · ' + esc(x.operadora) + '</span>' : '<span class="badge b-neutral">Particular</span>') + '</td><td class="tnum"><strong>' + brl(x.valor) + '</strong></td><td>' +
          (pg ? '<span class="badge b-ok">' + (pg.forma === 'Convênio' ? 'Guia ' + esc(pg.guia) : 'Pago · ' + esc(pg.forma) + (pg.parc > 1 ? ' ' + pg.parc + 'x' : '')) + '</span><br><span class="small muted">' + pg.hora + ' · ' + esc(pg.por.split(' ')[0]) + '</span>' : '<span class="badge b-warn">A receber</span>') + '</td><td>' +
          (pg ? '<button class="btn btn-g btn-sm" data-act="recibo">' + I('download', 14) + 'Recibo</button>' : '<button class="btn btn-p btn-sm" data-pay="' + payKey(a) + '">' + (x.conv ? 'Registrar guia' : 'Receber') + '</button>') + '</td></tr>';
      }).join('') : '<tr><td colspan="7" class="muted">' + (cxF === 'pend' ? 'Nenhum pagamento pendente agora.' : 'Nada por aqui ainda.') + '</td></tr>') +
      '</tbody></table></div>' +
      (atrasos.length ? '<section class="card" style="margin-top:16px"><div class="card-h"><h3>Pendências de dias anteriores</h3><span class="small muted">' + atrasos.length + ' paciente' + (atrasos.length > 1 ? 's' : '') + '</span></div><div class="stack" style="gap:8px">' + atrasos.map(function (x) { var p = pac(x.p); return '<div class="row between wrap" style="gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:12px"><span><strong>' + esc(p.nome) + '</strong><br><span class="small muted">' + esc(x.desc) + ' · venceu em ' + O.dmy(O.addDays(O.today(), x.venc)) + '</span></span><span class="row" style="gap:10px"><strong class="tnum">' + brl(x.v) + '</strong><button class="btn btn-o btn-sm" data-payrec="' + esc(x.p + x.desc) + '">Receber</button></span></div>'; }).join('') + '</div></section>' : '') +
      '<p class="small muted" style="margin-top:14px">' + I('lock', 12) + ' A recepção vê o valor de cada atendimento para receber do paciente ou registrar a guia do plano. Totais e resumos de faturamento ficam só com o dentista (o próprio) e com o gestor (geral).</p>';
  };

  var payModal = function (key, recItem) {
    var a = key ? AG.filter(function (x) { return payKey(x) === key; })[0] : null;
    var p = a ? pac(a.p) : pac(recItem.p), x = a ? atd(a) : { conv: false, valor: recItem.v, catNome: '' };
    var desc = a ? a.proc + ' · ' + dent(a.d).curto : recItem.desc;
    var forma = x.conv ? 'Convênio' : 'Pix';
    modal('<div class="row between" style="margin-bottom:12px"><h2 style="font-size:20px">' + (x.conv ? 'Registrar atendimento no plano' : 'Receber pagamento') + '</h2><button class="icon-btn" data-close aria-label="Fechar">' + I('x', 18) + '</button></div>' +
      '<div class="card" style="box-shadow:none;padding:14px;margin-bottom:14px"><div class="row between" style="gap:12px"><span><strong>' + esc(p.nome) + '</strong><br><span class="small muted">' + esc(desc) + '</span></span><strong class="tnum" style="font-size:22px">' + brl(x.valor) + '</strong></div></div>' +
      (x.conv
        ? '<div class="stack" style="gap:12px"><p class="small muted">Plano: <strong style="color:var(--text)">' + esc(x.operadora) + '</strong>. O valor é pago pela operadora; o paciente não paga nada na recepção.</p><label class="field">Nº da guia / autorização<input class="input" id="pgguia" placeholder="ex.: 77120394"></label><label class="check"><input type="checkbox" id="pgass"><span>Paciente assinou a guia (ou confirmou o token do plano)</span></label></div>'
        : '<div class="stack" style="gap:12px"><span class="field">Forma de pagamento</span><div class="row wrap" style="gap:8px" id="pgf">' + ['Pix', 'Cartão de débito', 'Cartão de crédito', 'Dinheiro'].map(function (f) { return '<button type="button" class="chip" data-f="' + f + '" aria-pressed="' + (f === forma) + '">' + f + '</button>'; }).join('') + '</div>' +
          '<label class="field" id="pgparcw" hidden>Parcelas<select class="select" id="pgparc">' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<option value="' + n + '">' + n + 'x de ' + brl(x.valor / n) + (n > 1 ? ' sem juros' : '') + '</option>'; }).join('') + '</select></label>' +
          '<div id="pgdin" hidden class="grid g2" style="gap:12px"><label class="field">Valor entregue<input class="input" id="pgent" inputmode="decimal" placeholder="0,00"></label><div class="field">Troco<strong class="tnum" id="pgtroco" style="font-size:20px;padding-top:8px">—</strong></div></div>' +
          '<p class="small muted" id="pgpix">O QR Code do Pix aparece na maquininha ou no celular do paciente. A baixa é automática quando o banco confirma.</p></div>') +
      '<label class="check" style="margin-top:14px"><input type="checkbox" id="pgrec" checked><span>Enviar ' + (x.conv ? 'comprovante' : 'recibo') + ' no WhatsApp do paciente</span></label>' +
      '<div class="row wrap" style="justify-content:flex-end;margin-top:18px"><button class="btn btn-g" data-close>Cancelar</button><button class="btn btn-p" id="pgok">' + (x.conv ? 'Registrar guia' : 'Confirmar recebimento') + '</button></div>',
      function (el, close) {
        var $ = function (s) { return el.querySelector(s); };
        var sync = function () {
          if (x.conv) return;
          $('#pgparcw').hidden = forma !== 'Cartão de crédito'; $('#pgdin').hidden = forma !== 'Dinheiro'; $('#pgpix').hidden = forma !== 'Pix';
          el.querySelectorAll('[data-f]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.f === forma); });
        };
        el.querySelectorAll('[data-f]').forEach(function (b) { b.addEventListener('click', function () { forma = b.dataset.f; sync(); }); });
        var ent = $('#pgent');
        if (ent) ent.addEventListener('input', function () { var v = parseFloat(ent.value.replace(/\./g, '').replace(',', '.')); $('#pgtroco').textContent = isNaN(v) ? '—' : v < x.valor ? 'faltam ' + brl(x.valor - v) : brl(v - x.valor); });
        sync();
        $('#pgok').addEventListener('click', function () {
          if (x.conv) {
            var g = $('#pgguia').value.trim();
            if (!g) { $('#pgguia').focus(); $('#pgguia').style.borderColor = 'var(--bad)'; O.toast('Informe o número da guia.'); return; }
            if (!$('#pgass').checked) { O.toast('Confirme a assinatura da guia.'); return; }
          }
          if (forma === 'Dinheiro') { var v = parseFloat(($('#pgent').value || '').replace(/\./g, '').replace(',', '.')); if (isNaN(v) || v < x.valor) { $('#pgent').focus(); O.toast('O valor entregue é menor que o valor do atendimento.'); return; } }
          var d = new Date(), reg = { forma: forma, hora: O.pad(d.getHours()) + ':' + O.pad(d.getMinutes()), por: R().nome, parc: forma === 'Cartão de crédito' ? +$('#pgparc').value : 1, guia: x.conv ? $('#pgguia').value.trim() : '' };
          if (key) S.pay[key] = reg; else { S.payRec = S.payRec || {}; S.payRec[recItem.p + recItem.desc] = reg; }
          save(); audit(x.conv ? 'Registrou guia de convênio' : 'Recebeu pagamento (' + forma + ')', p.nome);
          close(); O.toast((x.conv ? 'Guia registrada.' : 'Pagamento registrado.') + ($('#pgrec').checked ? ' ' + (x.conv ? 'Comprovante' : 'Recibo') + ' enviado no WhatsApp.' : '')); render();
        });
      });
  };

  /* financeiro */
  var recRow = function (r) {
    var p = pac(r.p), d = O.addDays(O.today(), r.venc);
    var st = { pago: '<span class="badge b-ok">Recebido</span>', aberto: '<span class="badge b-info">A receber</span>', atraso: '<span class="badge b-bad">Em atraso · ' + (-r.venc) + ' d</span>', conv: '<span class="badge b-neutral">Convênio</span>' }[r.st];
    return '<tr><td><strong>' + esc(p.nome) + '</strong><br><span class="small muted">' + esc(r.desc) + '</span></td><td class="tnum">' + O.dmy(d) + '</td><td>' + esc(r.forma) + '</td><td class="tnum">' + (r.v ? brl(r.v) : '—') + '</td><td>' + st + '</td></tr>';
  };
  pages.financeiro = function () {
    var r = R(), rec = REC.filter(function (x) { return x.st === 'pago'; }).reduce(function (s, x) { return s + x.v; }, 0);
    var aRec = REC.filter(function (x) { return x.st === 'aberto' || x.st === 'atraso'; }).reduce(function (s, x) { return s + x.v; }, 0);
    var atr = REC.filter(function (x) { return x.st === 'atraso'; }).reduce(function (s, x) { return s + x.v; }, 0);
    var aPag = PAG.reduce(function (s, x) { return s + x.v; }, 0);
    var gestor = S.role === 'gestor';
    var flow = [[-6, 9.8, 4.1], [-5, 12.4, 2.2], [-4, 8.6, 6.8], [-3, 14.1, 3.0], [-2, 10.2, 1.9], [-1, 11.7, 14.2], [0, 6.2, 2.1]];
    var mAnt = DENTS.map(function (d) { return prodOf(d.id, 'mesant').v; }), bAnt = mAnt.reduce(function (a, b) { return a + b; }, 0), nomeAnt = perLabel('mesant').split(' ')[0].toLowerCase();
    var comT = DENTS.reduce(function (t, d, i) { return t + mAnt[i] * d.com; }, 0);
    return ph('Financeiro', MESES[O.today().getMonth()].replace(/^./, function (c) { return c.toUpperCase(); }) + ' de ' + O.today().getFullYear() + ' · contas, caixa e resultado', '<div class="row wrap"><a class="btn btn-o btn-sm" href="#faturamento">' + I('trend', 16) + 'Faturamento</a><button class="btn btn-o btn-sm" data-act="soon">' + I('download', 16) + 'Exportar</button><button class="btn btn-p btn-sm" data-act="soon">' + I('plus', 16) + 'Lançamento</button></div>') +
      '<div class="grid g4" style="margin-bottom:16px">' +
      [['Recebido hoje', brl(rec), 'Pix e cartão conciliados', ''], ['A receber (30 d)', brl(aRec), REC.filter(function (x) { return x.st !== 'pago' && x.st !== 'conv'; }).length + ' lançamentos', ''], ['Inadimplência', brl(atr), '2 pacientes · régua de cobrança ativa', 'down'], [gestor ? 'A pagar (10 d)' : 'Formas de pagamento', gestor ? brl(aPag) : 'Pix · cartão · boleto', gestor ? PAG.length + ' contas' : 'link de pagamento no WhatsApp', '']].map(function (k) { return '<section class="card kpi"><span class="small muted">' + k[0] + '</span><span class="v tnum" style="font-size:22px">' + k[1] + '</span><span class="d ' + k[3] + '">' + k[2] + '</span></section>'; }).join('') + '</div>' +
      '<div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:16px" id="fgrid"><section class="stack" style="gap:10px"><div class="row between"><h3 style="font-size:16px">Contas a receber</h3><button class="btn btn-ai btn-sm" data-act="cobrar">' + I('spark', 14) + 'Cobrança gentil para atrasados</button></div><div class="table-wrap"><table><thead><tr><th>Paciente</th><th>Vencimento</th><th>Forma</th><th>Valor</th><th>Situação</th></tr></thead><tbody>' + REC.map(recRow).join('') + '</tbody></table></div></section>' +
      '<div class="stack" style="gap:16px">' +
      (gestor ? '<section class="card"><div class="card-h"><h3>Fluxo de caixa · 7 dias</h3><span class="small muted">mil R$</span></div><div class="bars" style="height:150px">' + flow.map(function (f) { var mx = 15; return '<div class="b"><div class="row" style="gap:3px;align-items:flex-end;height:100%;width:100%;justify-content:center"><i style="height:' + (f[1] / mx * 100) + '%;max-width:14px" title="Entradas ' + brl(f[1] * 1000) + '"></i><i style="height:' + (f[2] / mx * 100) + '%;max-width:14px;background:var(--bad)" title="Saídas ' + brl(f[2] * 1000) + '"></i></div><span>' + O.WDS[O.addDays(O.today(), f[0]).getDay()] + '</span></div>'; }).join('') + '</div><div class="legend" style="margin-top:8px"><span><i class="dot" style="background:var(--accent)"></i>Entradas</span><span><i class="dot" style="background:var(--bad)"></i>Saídas</span></div></section>' +
        '<section class="card"><div class="card-h"><h3>Comissões · ' + nomeAnt + '</h3><span class="small muted">sobre o bruto</span></div><div class="stack" style="gap:8px">' + DENTS.map(function (d, i) { var prod = mAnt[i]; return '<div class="row between small"><span>' + d.curto + ' · ' + Math.round(d.com * 100) + '%</span><strong class="tnum">' + brl(prod * d.com) + '</strong></div>'; }).join('') + '</div></section>' +
        '<section class="card"><div class="card-h"><h3>DRE simplificado</h3><span class="small muted">' + nomeAnt + '</span></div><div class="stack small" style="gap:6px">' + [['Faturamento bruto', bAnt], ['(−) Descontos definidos pelo gestor', -(bAnt - liq(bAnt))], ['(−) Impostos (Simples, 6%)', -bAnt * .06], ['(−) Comissões', -comT], ['(−) Laboratório e materiais', -bAnt * .11], ['(−) Despesas fixas', -24300]].concat([['= Resultado', 0]]).map(function (x, i, arr) { if (i === 6) x[1] = arr.slice(0, 6).reduce(function (a, y) { return a + y[1]; }, 0); return x; }).map(function (x, i) { return '<div class="row between"' + (i === 6 ? ' style="border-top:1px solid var(--line);padding-top:6px;font-weight:700"' : '') + '><span>' + x[0] + '</span><span class="tnum">' + brl(x[1]) + '</span></div>'; }).join('') + '</div></section>'
        : '<section class="card"><div class="card-h"><h3>NFS-e</h3><span class="badge b-info">Fase 2</span></div><p class="small muted">Emissão automática de nota fiscal de serviço a cada recebimento.</p></section>') +
      '</div></div>';
  };

  /* WhatsApp: assistente com IA + transferência para a equipe */
  var waSel = 1;
  pages.whatsapp = function () {
    var c = WA.filter(function (w) { return w.id === waSel; })[0], p = pac(c.p);
    return ph('WhatsApp', 'Assistente com IA atende 24h e passa para a equipe quando precisa',
      '<label class="row" style="gap:10px;font-weight:600;font-size:14px;cursor:pointer"><input type="checkbox" id="waauto"' + (S.waAuto ? ' checked' : '') + ' style="width:20px;height:20px;accent-color:var(--ai)">Assistente automático ' + (S.waAuto ? '<span class="badge b-ai">ligado</span>' : '<span class="badge b-neutral">desligado</span>') + '</label>') +
      '<div class="wa"><div class="wa-list" role="list">' + WA.map(function (w) {
        var pp = pac(w.p);
        return '<button role="listitem" data-wa="' + w.id + '" aria-current="' + (w.id === waSel) + '"><span class="av">' + O.initials(pp.nome) + '</span><span style="min-width:0;flex:1"><span class="row between"><strong style="font-size:14px">' + esc(pp.nome.split(' ').slice(0, 2).join(' ')) + '</strong><span class="small muted">' + (w.min < 60 ? w.min + ' min' : Math.round(w.min / 60) + ' h') + '</span></span><span class="small muted" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(w.last) + '</span><span class="row" style="gap:6px;margin-top:4px">' + (w.need ? '<span class="badge b-warn">Precisa da equipe</span>' : '<span class="badge b-ai">IA resolveu</span>') + '<span class="badge b-neutral">' + w.tag + '</span></span></span></button>';
      }).join('') + '</div>' +
      '<div class="wa-conv"><div class="row between" style="padding:12px 16px;border-bottom:1px solid var(--line)"><div class="row" style="gap:10px"><span class="av">' + O.initials(p.nome) + '</span><div><strong>' + esc(p.nome) + '</strong><p class="small muted">' + p.tel + '</p></div></div><a class="btn btn-o btn-sm" href="#pacientes/' + p.id + '">Ficha</a></div>' +
      '<div class="wa-msgs" id="wam">' + c.msgs.map(function (m) { return '<div class="wm ' + m[0] + '">' + (m[2] ? '<span class="by">' + m[2] + '</span>' : '') + esc(m[1]) + '</div>'; }).join('') + '</div>' +
      (c.sug ? '<div style="padding:12px 16px;border-top:1px solid var(--line)">' + aiBox('Resposta sugerida', '<textarea class="textarea" id="wasug" style="min-height:90px;background:var(--surface)">' + esc(c.sug) + '</textarea>', '<button class="btn btn-ai btn-sm" data-act="wasend">' + I('send', 14) + 'Enviar</button><button class="btn btn-g btn-sm" data-act="wadis">Descartar</button>') + '</div>' : '') +
      '<form class="row" id="waf" style="padding:12px 16px;border-top:1px solid var(--line);gap:8px"><label for="wat" style="position:absolute;left:-999px">Mensagem</label><input class="input" id="wat" placeholder="Escrever como equipe…" autocomplete="off"><button class="btn btn-p" aria-label="Enviar">' + I('send', 18) + '</button></form></div>' +
      '<aside class="wa-side"><h3 style="font-size:15px">Contexto do paciente</h3>' +
      (p.alertas.length ? '<div class="row wrap" style="gap:6px">' + p.alertas.map(function (x) { return '<span class="alert-chip">' + esc(x) + '</span>'; }).join('') + '</div>' : '') +
      '<div class="stack small" style="gap:6px"><div class="row between"><span class="muted">Convênio</span><strong>' + p.conv + '</strong></div><div class="row between"><span class="muted">Saldo</span><strong>' + (p.saldo ? brl(p.saldo) : '—') + '</strong></div><div class="row between"><span class="muted">Hoje</span><strong>' + (AG.filter(function (a) { return a.p === p.id; }).map(function (a) { return a.h; }).join(', ') || '—') + '</strong></div></div>' +
      '<div class="card" style="box-shadow:none;padding:14px"><strong style="font-size:13px">O assistente pode</strong><ul class="small muted" style="margin:6px 0 0;padding-left:18px"><li>Confirmar, remarcar e cancelar</li><li>Responder sobre convênios, preços e pagamento</li><li>Enviar 2ª via de Pix e documentos</li></ul><strong style="font-size:13px;display:block;margin-top:10px">Sempre passa para a equipe</strong><ul class="small muted" style="margin:6px 0 0;padding-left:18px"><li>Dor, sangramento, inchaço, urgência</li><li>Dúvidas clínicas e diagnóstico</li><li>Reclamações</li></ul></div></aside></div>';
  };

  /* configurações */
  pages.config = function () {
    var perms = [['Agenda de todos os dentistas', 1, 0, 1], ['Prontuário, odontograma e evolução', 1, 1, 0], ['Fotos e radiografias', 1, 1, 0], ['Anamnese e alertas de saúde', 1, 1, 0], ['Orçamentos (valor de cada um)', 1, 1, 1], ['Valor de cada atendimento e recebimento', 1, 1, 1], ['Faturamento próprio (bruto e líquido)', 1, 1, 0], ['Faturamento geral da clínica', 1, 0, 0], ['Fluxo de caixa, DRE e comissões', 1, 0, 0], ['WhatsApp da clínica', 1, 0, 1], ['Usuários e configurações', 1, 0, 0]];
    var yes = '<span style="color:var(--ok)">' + I('check', 18) + '</span>', no = '<span class="muted">—</span>';
    return ph('Configurações', 'Equipe, permissões e segurança') +
      '<div class="grid" style="grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:16px" id="cgrid"><div class="stack" style="gap:16px">' +
      '<section class="card"><div class="card-h"><h3>Permissões por perfil</h3><button class="btn btn-g btn-sm" data-act="soon">Editar</button></div><div class="table-wrap" style="box-shadow:none"><table class="perm"><thead><tr><th>Recurso</th><th>Gestor</th><th>Dentista</th><th>Recepção</th></tr></thead><tbody>' +
      perms.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + (r[1] ? yes : no) + '</td><td>' + (r[2] ? yes : no) + '</td><td>' + (r[3] ? yes : no) + '</td></tr>'; }).join('') + '</tbody></table></div><p class="small muted" style="margin-top:8px">Dentista vê só a própria agenda e o próprio faturamento. Recepção vê o valor de cada atendimento, sem totais.</p></section>' +
      '<section class="card"><div class="card-h"><h3>Log de auditoria · hoje</h3><button class="btn btn-g btn-sm" data-act="soon">' + I('download', 16) + 'Exportar</button></div><div class="table-wrap" style="box-shadow:none"><table><thead><tr><th>Hora</th><th>Usuário</th><th>Ação</th><th>Paciente</th></tr></thead><tbody>' +
      (S.aud || []).slice().reverse().concat(AUD).slice(0, 20).map(function (a) { return '<tr><td class="tnum">' + a[0] + '</td><td>' + esc(a[1]) + '</td><td>' + esc(a[2]) + '</td><td>' + esc(a[3]) + '</td></tr>'; }).join('') + '</tbody></table></div></section></div>' +
      '<div class="stack" style="gap:16px"><section class="card"><div class="card-h"><h3>Equipe</h3><button class="btn btn-o btn-sm" data-act="soon">' + I('plus', 16) + 'Convidar</button></div><div class="stack" style="gap:10px">' +
      [['Fernando Augusto', 'Gestor'], ['Dra. Hemanuelly Brito', 'Dentista · CRO-PE [nº]'], ['Dr. Rafael Moura', 'Dentista · CRO-PE 13.907'], ['Dra. Camila Arruda', 'Dentista · CRO-PE 15.236'], ['Dr. Thiago Peixoto', 'Dentista · CRO-PE 16.051'], ['Juliana Melo', 'Recepção']].map(function (u) { return '<div class="row between"><span class="row" style="gap:10px"><span class="av">' + O.initials(u[0]) + '</span><span><strong style="font-size:14px;display:block">' + u[0] + '</strong><span class="small muted">' + u[1] + '</span></span></span><span class="badge b-ok">2FA</span></div>'; }).join('') + '</div></section>' +
      '<section class="card stack" style="gap:12px"><div class="row between"><h3 style="font-size:16px">Faturamento líquido</h3>' + (S.liqSet ? '<span class="badge b-ok">Definido</span>' : '<span class="badge b-warn">A definir</span>') + '</div>' +
      '<p class="small muted">Líquido = bruto − descontos. Enquanto não houver definição, o líquido fica igual ao bruto para todos.</p>' +
      '<label class="field">Descontos sobre o faturamento bruto (%)<input class="input" id="liqpct" inputmode="decimal" value="' + String(liqPct()).replace('.', ',') + '" style="max-width:160px"></label>' +
      '<p class="small muted">Ex.: taxas de cartão, impostos ou repasses que o gestor decidir descontar.</p>' +
      '<div class="row wrap" style="gap:8px"><button class="btn btn-p btn-sm" data-act="liqsave">Salvar regra</button>' + (S.liqSet ? '<button class="btn btn-g btn-sm" data-act="liqreset">Voltar para “a definir”</button>' : '') + '</div></section>' +
      '<section class="card stack" style="gap:10px"><h3 style="font-size:16px">Segurança e LGPD</h3>' +
      [['Autenticação em dois fatores', 'Obrigatória para todos'], ['Backup', 'Diário às 08:00 · último concluído hoje'], ['Retenção do prontuário', '20 anos (CFO)'], ['Encarregado de dados (DPO)', 'dpo@mareodonto.exemplo'], ['Isolamento de dados', 'Por clínica (Row Level Security)']].map(function (x) { return '<div class="row between small"><span class="muted">' + x[0] + '</span><strong style="text-align:right">' + x[1] + '</strong></div>'; }).join('') + '</section>' +
      '<section class="card stack" style="gap:10px"><h3 style="font-size:16px">Inteligência artificial</h3>' +
      [['Previsão de faltas', true], ['Ditado e organização da evolução', true], ['Assistente do WhatsApp', true], ['Resumo do paciente', true]].map(function (x) { return '<label class="row between small" style="cursor:pointer"><span>' + x[0] + '</span><input type="checkbox"' + (x[1] ? ' checked' : '') + ' style="width:20px;height:20px;accent-color:var(--ai)"></label>'; }).join('') +
      '<p class="small muted">Toda saída de IA exige confirmação humana. Nenhum dado de paciente é usado para treinar modelos.</p></section></div></div>';
  };

  /* ================= componentes ================= */
  var modal = function (html, onMount) {
    var bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = '<div class="modal" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(bg);
    var prev = document.activeElement;
    var close = function () { bg.dispatchEvent(new Event('remove')); bg.remove(); document.removeEventListener('keydown', k); if (prev && prev.focus) prev.focus(); };
    var k = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', k);
    bg.addEventListener('click', function (e) { if (e.target === bg || e.target.closest('[data-close]')) close(); });
    var f = bg.querySelector('input,select,button'); if (f) f.focus();
    if (onMount) onMount(bg, close);
  };
  var drawer = function (html, onMount) {
    var bg = document.createElement('div'); bg.className = 'drawer-bg';
    var d = document.createElement('aside'); d.className = 'drawer'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.innerHTML = html;
    document.body.appendChild(bg); document.body.appendChild(d);
    var close = function () { bg.remove(); d.remove(); document.removeEventListener('keydown', k); };
    var k = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', k);
    bg.addEventListener('click', close);
    d.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) close(); });
    d.querySelectorAll('[data-act]').forEach(function (b) { b.addEventListener('click', function () { act(b.dataset.act, b); }); });
    var f = d.querySelector('button'); if (f) f.focus();
    if (onMount) onMount(d, close);
  };

  /* ================= ações ================= */
  var act = function (a, b) {
    if (a === 'theme') { O.theme(O.theme() === 'dark' ? 'light' : 'dark'); render(); }
    else if (a === 'logout') { S.logged = false; save(); location.hash = ''; render(); }
    else if (a === 'menu') document.getElementById('ash').classList.toggle('open');
    else if (a === 'newappt') newAppt();
    else if (a === 'soon') O.toast('Disponível na versão completa.');
    else if (a === 'newpac') newPatient();
    else if (a === 'recibo') O.toast('Recibo reenviado no WhatsApp do paciente.');
    else if (a === 'liqsave') { var v = parseFloat((document.getElementById('liqpct').value || '0').replace(',', '.')); if (isNaN(v) || v < 0 || v >= 100) { O.toast('Informe um percentual entre 0 e 99.'); return; } S.liqPct = v; S.liqSet = true; save(); audit('Definiu descontos do faturamento líquido (' + String(v).replace('.', ',') + '%)', '—'); O.toast('Regra salva. O líquido passa a descontar ' + String(v).replace('.', ',') + '% do bruto.'); render(); }
    else if (a === 'liqreset') { S.liqPct = 0; S.liqSet = false; save(); O.toast('Líquido voltou a ser igual ao bruto.'); render(); }
    else if (a === 'cmp') { var cp = pac(location.hash.split('/')[1]); if (cp) compare(cp); }
    else if (a === 'imgclear') { imgF = { tipo: 'all', etapa: 'all', dente: '', arq: false }; render(); }
    else if (a === 'remind') O.toast('Lembretes com pedido de confirmação enviados para 3 pacientes.');
    else if (a === 'remind1') O.toast('Lembrete enviado no WhatsApp com botões Confirmar / Remarcar.');
    else if (a === 'wait') O.toast('3 pacientes da lista de espera avisados sobre o possível encaixe.');
    else if (a === 'wa1') { location.hash = '#whatsapp'; }
    else if (a === 'recall') modal('<h2 style="font-size:20px;margin-bottom:6px">Campanha de retorno semestral</h2><p class="muted" style="margin-bottom:14px">' + PACS.filter(function (p) { return p.ult < -180; }).length + ' pacientes sem consulta há mais de 6 meses.</p>' + aiBox('Mensagem sugerida', '<textarea class="textarea" style="background:var(--surface)">Oi, {primeiro_nome}! Já faz um tempinho desde sua última visita à Maré Odontologia. Que tal agendar sua limpeza e revisão? É só responder esta mensagem ou tocar no link: mareodonto.exemplo/agendar</textarea>', '') + '<div class="row wrap" style="justify-content:flex-end;margin-top:16px"><button class="btn btn-g" data-close>Cancelar</button><button class="btn btn-p" data-close id="rc">Enviar para ' + PACS.filter(function (p) { return p.ult < -180; }).length + ' pacientes</button></div>', function (el) { el.querySelector('#rc').addEventListener('click', function () { O.toast('Campanha agendada para hoje às 18:00.'); }); });
    else if (a === 'cobrar') modal('<h2 style="font-size:20px;margin-bottom:12px">Cobrança de parcelas em atraso</h2>' + aiBox('Mensagem sugerida (tom gentil)', '<textarea class="textarea" style="background:var(--surface)">Oi, {primeiro_nome}, tudo bem? Notamos que a parcela de {valor} venceu em {data}. Se já pagou, desconsidere. Para facilitar, segue o Pix: {link_pix}. Qualquer dúvida, estamos por aqui.</textarea>', '') + '<p class="small muted" style="margin-top:10px">Vai para Severino Ramos e Paulo Henrique, com link de Pix individual.</p><div class="row wrap" style="justify-content:flex-end;margin-top:16px"><button class="btn btn-g" data-close>Cancelar</button><button class="btn btn-p" data-close id="cb">Enviar no WhatsApp</button></div>', function (el) { el.querySelector('#cb').addEventListener('click', function () { O.toast('Mensagens de cobrança enviadas.'); }); });
    else if (a === 'plan') O.toast('Plano de tratamento gerado a partir do odontograma · enviado ao portal do paciente para aprovação.');
    else if (a === 'wasend') { var c = WA.filter(function (w) { return w.id === waSel; })[0]; c.msgs.push(['out', document.getElementById('wasug').value, R().nome.split(' ')[0] + ' (equipe)']); c.sug = ''; c.need = false; c.last = 'Você: ' + c.msgs[c.msgs.length - 1][1].slice(0, 40); render(); O.toast('Mensagem enviada.'); }
    else if (a === 'wadis') { WA.filter(function (w) { return w.id === waSel; })[0].sug = ''; render(); }
  };

  var bind = function (route) {
    app.querySelectorAll('[data-act]').forEach(function (b) { b.addEventListener('click', function () { act(b.dataset.act, b); }); });
    var rs = document.getElementById('rolesel');
    if (rs) rs.addEventListener('change', function () { S.role = rs.value; fatPer = 'hoje'; cxF = 'pend'; save(); var base = location.hash.slice(1).split('/')[0]; if (R().nav.indexOf(base) < 0) location.hash = '#painel'; render(); O.toast('Perfil: ' + R().cargo); });
    /* busca global */
    var gs = document.getElementById('gs'), sr = document.getElementById('sres');
    if (gs) {
      gs.addEventListener('input', function () {
        var q = gs.value.trim().toLowerCase(); if (!q) { sr.hidden = true; return; }
        var hits = PACS.filter(function (p) { return (p.nome + ' ' + p.tel).toLowerCase().indexOf(q) >= 0; }).slice(0, 6);
        sr.innerHTML = hits.length ? hits.map(function (p) { return '<a href="#pacientes/' + p.id + '">' + avHTML(p) + '<span><strong>' + esc(p.nome) + '</strong><br><span class="small muted">' + p.tel + ' · ' + p.conv + '</span></span></a>'; }).join('') : '<p class="small muted" style="padding:10px">Nenhum paciente encontrado.</p>';
        sr.hidden = false;
      });
      gs.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var f = sr.querySelector('a'); if (f) location.hash = f.getAttribute('href'); } if (e.key === 'Escape') { sr.hidden = true; gs.blur(); } });
      sr.addEventListener('click', function () { sr.hidden = true; gs.value = ''; });
    }
    app.querySelectorAll('[data-appt]').forEach(function (b) { b.addEventListener('click', function () { openAppt(b.dataset.appt); }); });
    app.querySelectorAll('[data-free]').forEach(function (b) { var go = function () { var k = b.dataset.free.split('|'); newAppt({ d: k[0], h: k[1] }); }; b.addEventListener('click', go); b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); });
    app.querySelectorAll('[data-day]').forEach(function (b) { b.addEventListener('click', function () { var v = +b.dataset.day; agDay = v === 0 ? 0 : agDay + v; render(); }); });
    var pf = document.getElementById('pf');
    if (pf) pf.addEventListener('input', function () { pfilter = pf.value; var pos = pf.selectionStart; render(); var n = document.getElementById('pf'); n.focus(); n.setSelectionRange(pos, pos); });
    app.querySelectorAll('tr[data-go]').forEach(function (tr) { tr.addEventListener('click', function (e) { if (!e.target.closest('a')) location.hash = tr.dataset.go; }); });
    app.querySelectorAll('[data-tab]').forEach(function (b) { b.addEventListener('click', function () { ptab = b.dataset.tab; render(); }); });
    /* faturamento e recebimentos */
    app.querySelectorAll('[data-per]').forEach(function (b) { b.addEventListener('click', function () { fatPer = b.dataset.per; render(); }); });
    app.querySelectorAll('[data-cx]').forEach(function (b) { b.addEventListener('click', function () { cxF = b.dataset.cx; render(); }); });
    app.querySelectorAll('[data-pay]').forEach(function (b) { b.addEventListener('click', function () { payModal(b.dataset.pay); }); });
    app.querySelectorAll('[data-payrec]').forEach(function (b) { b.addEventListener('click', function () { var it = REC.filter(function (x) { return x.p + x.desc === b.dataset.payrec; })[0]; if (it) payModal(null, it); }); });
    /* imagens e foto do paciente */
    var curP = route.split('/')[0] === 'pacientes' && route.split('/')[1] ? pac(route.split('/')[1]) : null;
    app.querySelectorAll('[data-avatar]').forEach(function (inp) { inp.addEventListener('change', function () { var f = inp.files[0]; if (!f || !curP) return; M.setAvatar(curP.id, f).then(function () { audit('Alterou foto do paciente', curP.nome); O.toast('Foto atualizada.'); render(); }, function (e) { O.toast(e.message); }); }); });
    if (curP) {
      app.querySelectorAll('[data-up]').forEach(function (inp) { inp.addEventListener('change', function () { if (inp.files.length) uploadModal(curP, inp.files); inp.value = ''; }); });
      app.querySelectorAll('[data-view]').forEach(function (b) { b.addEventListener('click', function () { viewer(curP, b.dataset.view); }); });
      app.querySelectorAll('[data-pick]').forEach(function (c) { c.addEventListener('change', function () { var id = c.dataset.pick; imgSel = imgSel.filter(function (x) { return x !== id; }); if (c.checked) { imgSel.push(id); if (imgSel.length > 2) imgSel.shift(); } render(); }); });
      app.querySelectorAll('[data-imgf]').forEach(function (b) { b.addEventListener('click', function () { imgF.tipo = b.dataset.v; render(); }); });
      app.querySelectorAll('[data-odoimg]').forEach(function (b) { b.addEventListener('click', function () { imgF = { tipo: 'all', etapa: 'all', dente: b.dataset.odoimg, arq: false }; ptab = 'imagens'; render(); }); });
      var ie = document.getElementById('imgEt'); if (ie) ie.addEventListener('change', function () { imgF.etapa = ie.value; render(); });
      var idn = document.getElementById('imgDe'); if (idn) idn.addEventListener('input', function () { var v = idn.value.replace(/\D/g, '').slice(0, 2); idn.value = v; if (v.length === 2 || !v) { imgF.dente = v; render(); var n = document.getElementById('imgDe'); n.focus(); n.setSelectionRange(v.length, v.length); } });
      var ia = document.getElementById('imgArq'); if (ia) ia.addEventListener('change', function () { imgF.arq = ia.checked; render(); });
      var zone = document.getElementById('imgzone');
      if (zone) {
        zone.addEventListener('dragover', function (e) { if (e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types, 'Files') >= 0) { e.preventDefault(); zone.classList.add('dz'); } });
        zone.addEventListener('dragleave', function (e) { if (!zone.contains(e.relatedTarget)) zone.classList.remove('dz'); });
        zone.addEventListener('drop', function (e) { zone.classList.remove('dz'); if (e.dataTransfer && e.dataTransfer.files.length) { e.preventDefault(); uploadModal(curP, e.dataTransfer.files); } });
      }
    }
    app.querySelectorAll('[data-odo]').forEach(function (b) { b.addEventListener('click', function () { odoMode = b.dataset.odo; render(); }); });
    app.querySelectorAll('[data-tool]').forEach(function (b) { b.addEventListener('click', function () { odoTool = b.dataset.tool; render(); }); });
    app.querySelectorAll('.tooth .f').forEach(function (f) {
      f.addEventListener('click', function () {
        var pid = route.split('/')[1], data = S.odo['p' + pid], n = f.dataset.t, face = f.dataset.f;
        data[n] = data[n] || {}; data[n].f = data[n].f || {};
        var whole = ['ausente', 'implante', 'coroa', 'canal'].indexOf(odoTool) >= 0;
        if (odoTool === 'limpar') { delete data[n]; }
        else if (whole && face === 'O') { data[n].w = data[n].w === odoTool ? undefined : odoTool; }
        else if (whole) { data[n].w = odoTool; }
        else { data[n].f[face] = data[n].f[face] === odoTool ? undefined : odoTool; }
        save(); render();
      });
    });
    /* evolução */
    var evt = document.getElementById('evt');
    if (evt) {
      var pid = route.split('/')[1], ok = document.getElementById('evok'), sign = document.getElementById('evsign');
      var chk = function () { sign.disabled = !(ok.checked && evt.value.trim().length > 10); };
      evt.addEventListener('input', chk); ok.addEventListener('change', chk);
      var dictating = null;
      document.getElementById('dict').addEventListener('click', function () {
        var btn = this, st = document.getElementById('recst');
        if (dictating) { clearInterval(dictating); dictating = null; st.innerHTML = ''; btn.innerHTML = I('mic', 16) + 'Ditar'; return; }
        var txt = 'paciente compareceu para restauração do trinta e seis relatou que a sensibilidade melhorou anestesia infiltrativa com lidocaína sem vasoconstritor por causa da gestação isolamento relativo remoção do tecido cariado restauração em resina cor A2 em camadas ajuste oclusal e polimento orientado a evitar mastigar do lado esquerdo por duas horas próximo passo restauração do quarenta e seis ';
        var i = 0; st.innerHTML = '<span class="rec"><i></i>Gravando…</span>'; btn.innerHTML = I('x', 16) + 'Parar';
        dictating = setInterval(function () {
          var nx = txt.indexOf(' ', i + 1); if (nx < 0) { clearInterval(dictating); dictating = null; st.innerHTML = '<span class="badge b-ai">Transcrito</span>'; btn.innerHTML = I('mic', 16) + 'Ditar'; chk(); return; }
          evt.value += txt.slice(i, nx); i = nx; evt.scrollTop = evt.scrollHeight;
        }, 70);
      });
      document.getElementById('org').addEventListener('click', function () {
        var b = this; if (!evt.value.trim()) { O.toast('Dite ou escreva a evolução primeiro.'); return; }
        b.disabled = true; b.innerHTML = '<span class="spin"></span>Organizando…';
        setTimeout(function () {
          evt.value = 'S: Paciente refere melhora da sensibilidade no 36.\nO: Cárie oclusal no 36.\nA: Cárie ativa 36.\nP: Anestesia infiltrativa com lidocaína sem vasoconstritor (paciente gestante). Isolamento relativo, remoção do tecido cariado, restauração em resina composta cor A2 em incrementos, ajuste oclusal e polimento. Orientada a não mastigar do lado esquerdo por 2 h. Próxima etapa: restauração do 46.';
          b.disabled = false; b.innerHTML = I('spark', 16) + 'Organizar com IA (SOAP)'; document.getElementById('recst').innerHTML = '<span class="badge b-ai">Rascunho da IA · revise</span>'; chk();
        }, 900);
      });
      sign.addEventListener('click', function () {
        var hx = Math.random().toString(16).slice(2, 6) + '…' + Math.random().toString(16).slice(2, 6);
        S.evo['p' + pid].push({ d: O.dmy(O.today()), by: R().own ? R().nome : 'Dra. Hemanuelly Brito', t: evt.value.trim(), h: hx }); save();
        O.toast('Evolução assinada e registrada no log de auditoria.'); render();
      });
    }
    /* funil */
    var move = function (id, col) { var o = S.orc.filter(function (x) { return x.id === +id; })[0]; o.col = col; save(); render(); };
    app.querySelectorAll('[data-mv]').forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.mv.split('|'), o = S.orc.filter(function (x) { return x.id === +k[0]; })[0], i = COLS.map(function (c) { return c[0]; }).indexOf(o.col) + (+k[1]); if (i >= 0 && i < COLS.length) { move(k[0], COLS[i][0]); O.toast('Movido para "' + COLS[i][1] + '".'); } }); });
    app.querySelectorAll('.kcard').forEach(function (c) {
      c.addEventListener('dragstart', function (e) { c.classList.add('drag'); e.dataTransfer.setData('text/plain', c.dataset.orc); });
      c.addEventListener('dragend', function () { c.classList.remove('drag'); });
    });
    app.querySelectorAll('.col').forEach(function (col) {
      col.addEventListener('dragover', function (e) { e.preventDefault(); col.classList.add('over'); });
      col.addEventListener('dragleave', function () { col.classList.remove('over'); });
      col.addEventListener('drop', function (e) { e.preventDefault(); col.classList.remove('over'); move(e.dataTransfer.getData('text/plain'), col.dataset.col); });
    });
    app.querySelectorAll('[data-fu]').forEach(function (b) { b.addEventListener('click', function () { var o = ORC.filter(function (x) { return x.id === +b.dataset.fu; })[0], p = pac(o.p); modal('<h2 style="font-size:20px;margin-bottom:12px">Follow-up · ' + esc(p.nome) + '</h2>' + aiBox('Mensagem sugerida', '<textarea class="textarea" style="background:var(--surface)">Oi, ' + esc(p.nome.split(' ')[0]) + '! Aqui é da Maré Odontologia. Ficou alguma dúvida sobre o orçamento de ' + esc(o.t.toLowerCase()) + '? Podemos parcelar em até 18x no boleto, e a ' + dent(o.d).curto + ' pode te explicar cada etapa numa conversa rápida, sem custo.</textarea>', '') + '<div class="row wrap" style="justify-content:flex-end;margin-top:16px"><button class="btn btn-g" data-close>Cancelar</button><button class="btn btn-p" data-close id="fus">Enviar no WhatsApp</button></div>', function (el) { el.querySelector('#fus').addEventListener('click', function () { O.toast('Mensagem enviada para ' + p.nome.split(' ')[0] + '.'); }); }); }); });
    /* whatsapp */
    app.querySelectorAll('[data-wa]').forEach(function (b) { b.addEventListener('click', function () { waSel = +b.dataset.wa; render(); }); });
    var wam = document.getElementById('wam'); if (wam) wam.scrollTop = wam.scrollHeight;
    var waf = document.getElementById('waf');
    if (waf) waf.addEventListener('submit', function (e) { e.preventDefault(); var t = document.getElementById('wat').value.trim(); if (!t) return; var c = WA.filter(function (w) { return w.id === waSel; })[0]; c.msgs.push(['out', t, R().nome.split(' ')[0] + ' (equipe)']); c.need = false; c.last = 'Você: ' + t.slice(0, 40); render(); });
    var wau = document.getElementById('waauto'); if (wau) wau.addEventListener('change', function () { S.waAuto = wau.checked; save(); render(); O.toast(S.waAuto ? 'Assistente automático ligado.' : 'Assistente desligado: todas as mensagens vão para a equipe.'); });
    /* ajustes de layout responsivo */
    ['pgrid', 'rgrid', 'egrid', 'fgrid', 'cgrid', 'fatgrid'].forEach(function (id) { var g = document.getElementById(id); if (g && innerWidth < 1100) g.style.gridTemplateColumns = 'minmax(0,1fr)'; });
    app.querySelectorAll('.aside nav a').forEach(function (a) { a.addEventListener('click', function () { var s = document.getElementById('ash'); if (s) s.classList.remove('open'); }); });
  };

  /* ================= roteamento ================= */
  var render = function () {
    if (!S.logged) { renderLogin(); return; }
    var route = (location.hash || '#painel').slice(1), parts = route.split('/');
    if (!pages[parts[0]] || R().nav.indexOf(parts[0]) < 0) { route = 'painel'; parts = ['painel']; }
    var html;
    try { html = pages[parts[0]](parts[1]); } catch (err) { console.error(err); html = ph('Algo deu errado', '') + '<p class="muted">Recarregue a página.</p>'; }
    app.innerHTML = frame(route, html);
    document.title = NAV[parts[0]][0] + ' — OdontoFlow';
    bind(route);
  };
  window.addEventListener('hashchange', function () { var p = location.hash.slice(1).split('/'); if (p[0] === 'pacientes' && p[1]) { /* mantém aba */ } else ptab = 'resumo'; render(); window.scrollTo(0, 0); });
  document.addEventListener('paste', function (e) {
    if (document.querySelector('.modal-bg') || !document.getElementById('imgzone')) return;
    var files = Array.prototype.filter.call((e.clipboardData && e.clipboardData.files) || [], function (f) { return /^image\//.test(f.type); });
    var cp = pac(location.hash.split('/')[1]);
    if (files.length && cp) { e.preventDefault(); uploadModal(cp, files.map(function (f, i) { try { return new File([f], 'print-colado-' + (i + 1) + '.png', { type: f.type }); } catch (er) { return f; } })); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { var g = document.getElementById('gs'); if (g) { e.preventDefault(); g.focus(); } } });
  (S.newPacs || []).forEach(function (np) { if (!pac(np.id)) PACS.push(np); });
  M.ready().then(render, render);
})();
