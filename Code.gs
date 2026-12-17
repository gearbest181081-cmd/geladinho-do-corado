/* Site dos geladinhos - Google Apps Script
   Guarda tudo na planilha onde este script foi criado, em 3 abas: Config, Pessoas e Movimentos. */

/* O site fica no GitHub Pages e conversa com esta planilha por doPost.
   (Se existir um arquivo HTML "index" no projeto, o próprio link /exec também abre o site.) */
function doGet() {
  try {
    return HtmlService.createHtmlOutputFromFile('index')
      .setTitle('Geladinho do Corado')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  } catch (e) {
    return ContentService.createTextOutput(JSON.stringify({ ok: true, servico: 'Geladinho do Corado' }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  var out;
  try {
    var body = JSON.parse(e.postData.contents);
    out = gelApi(String(body.call || ''), body.args || {});
  } catch (err) {
    out = { __erro: String(err && err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

var ABAS = {
  Config: ['chave', 'valor'],
  Pessoas: ['id', 'nome', 'senha', 'whatsapp', 'avatar'],
  Movimentos: ['id', 'pessoaId', 'pessoa', 'tipo', 'quantidade', 'valor', 'data', 'status', 'ts', 'produtoId', 'sabor'],
  Produtos: ['id', 'sabor', 'categoria', 'preco', 'foto', 'cor', 'ativo']
};

function aba_(nome) {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(nome);
  if (!sh) {
    sh = ss.insertSheet(nome);
    sh.getRange(1, 1, 1, ABAS[nome].length).setValues([ABAS[nome]]).setFontWeight('bold');
    sh.setFrozenRows(1);
    sh.getRange('A:Z').setNumberFormat('@'); // texto puro, pra senha "0123" não virar 123
    if (nome === 'Config') {
      sh.getRange(2, 1, 5, 2).setValues([['preco', '6'], ['chavePix', ''], ['nomePix', ''], ['cidade', 'SAO PAULO'], ['senhaDona', '1234']]);
    }
  }
  if (sh.getLastColumn() < ABAS[nome].length) sh.getRange(1, 1, 1, ABAS[nome].length).setValues([ABAS[nome]]).setFontWeight('bold');
  return sh;
}

function linhas_(nome) {
  var sh = aba_(nome);
  var n = sh.getLastRow() - 1;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, ABAS[nome].length).getDisplayValues();
}

function gravar_(nome, rows) {
  var sh = aba_(nome);
  var cols = ABAS[nome].length;
  var n = sh.getLastRow() - 1;
  if (n > 0) sh.getRange(2, 1, n, cols).clearContent();
  if (rows.length) sh.getRange(2, 1, rows.length, cols).setNumberFormat('@').setValues(rows);
}

var sheetDb = {
  read: function () {
    var cfg = {};
    linhas_('Config').forEach(function (r) { cfg[r[0]] = r[1]; });
    var people = linhas_('Pessoas').filter(function (r) { return r[0]; })
      .map(function (r) { return { id: r[0], name: r[1], pin: r[2], phone: r[3] || '', avatar: r[4] || '' }; });
    var entries = linhas_('Movimentos').filter(function (r) { return r[0]; }).map(function (r) {
      return { id: r[0], personId: r[1], type: r[3], qty: Number(r[4]) || 0,
               amount: Number(String(r[5]).replace(',', '.')) || 0,
               at: Number(r[8]) || 0, status: r[7] || 'ok', productId: r[9] || '', productName: r[10] || '' };
    });
    var products = linhas_('Produtos').filter(function (r) { return r[0]; }).map(function (r) {
      return { id: r[0], name: r[1], cat: r[2] === 'gourmet' ? 'gourmet' : 'fruta',
               price: Number(String(r[3]).replace(',', '.')) || 0, photo: r[4] || '', color: r[5] || '#e3325f', active: r[6] !== 'nao' };
    });
    return { products: products, config: { price: Number(String(cfg.preco).replace(',', '.')) || 0, pixKey: cfg.chavePix || '',
                       name: cfg.nomePix || '', city: cfg.cidade || 'SAO PAULO', adminPin: cfg.senhaDona || '1234' },
             people: people, entries: entries };
  },
  write: function (st) {
    var c = st.config;
    gravar_('Config', [['preco', String(c.price)], ['chavePix', c.pixKey], ['nomePix', c.name], ['cidade', c.city], ['senhaDona', String(c.adminPin)]]);
    gravar_('Pessoas', st.people.map(function (p) { return [p.id, p.name, String(p.pin), p.phone || '', p.avatar || '']; }));
    var nomes = {};
    st.people.forEach(function (p) { nomes[p.id] = p.name; });
    var fuso = Session.getScriptTimeZone();
    gravar_('Movimentos', st.entries.map(function (e) {
      return [e.id, e.personId, nomes[e.personId] || '', e.type, String(e.qty), String(e.amount),
              Utilities.formatDate(new Date(e.at), fuso, 'dd/MM/yyyy HH:mm'), e.status, String(e.at),
              e.productId || '', e.productName || ''];
    }));
    gravar_('Produtos', (st.products || []).map(function (p) {
      return [p.id, p.name, p.cat, String(p.price), p.photo || '', p.color || '', p.active === false ? 'nao' : 'sim'];
    }));
  }
,
  /* Salva a foto do sabor numa pasta do Google Drive e devolve o link da imagem. */
  savePhoto: function (dataUrl, nome) {
    var m = String(dataUrl).match(/^data:(image\/[a-z]+);base64,(.+)$/);
    if (!m) return '';
    var pastas = DriveApp.getFoldersByName('Geladinhos - fotos');
    var pasta = pastas.hasNext() ? pastas.next() : DriveApp.createFolder('Geladinhos - fotos');
    var arq = pasta.createFile(Utilities.newBlob(Utilities.base64Decode(m[2]), m[1], nome + '.jpg'));
    arq.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return 'https://drive.google.com/thumbnail?id=' + arq.getId() + '&sz=w800';
  }
};

/* Chamado pelo site. Uma gravação por vez, pra duas pessoas não se atropelarem. */
function gelApi(call, args) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    return JSON.parse(JSON.stringify(gelHandle(sheetDb, call, args)));
  } finally {
    lock.releaseLock();
  }
}

/* Rode esta função uma vez pelo editor pra criar as abas e autorizar o script. */
function configurar() {
  Object.keys(ABAS).forEach(aba_);
  DriveApp.getRootFolder(); // pede a autorização do Drive para as fotos
  var st = sheetDb.read();
  if (!st.products.length) {
    st.products = [
      ['Buriti', 'fruta', '#f07a1e', 6], ['Coco', 'fruta', '#f7f3ea', 5], ['Cupuaçu', 'fruta', '#ecd09b', 5], ['Maracujá', 'fruta', '#f3c623', 6], ['Morango', 'fruta', '#e8506a', 5], ['Açaí', 'gourmet', '#4b2a6b', 6], ['Amendoim com doce de leite', 'gourmet', '#c98d4b', 6], ['Cocada', 'gourmet', '#f4ecd8', 6], ['Cupuaçu trufado', 'gourmet', '#d9bd8c', 6], ['Flocos', 'gourmet', '#f3eee2', 6], ['Leite condensado', 'gourmet', '#f4ebcf', 5], ['Maracujá trufado', 'gourmet', '#e7b92a', 6], ['Morango com Nutella', 'gourmet', '#e9a3b0', 6], ['Ninho com chocolate', 'gourmet', '#efe4cf', 6], ['Ninho com morango', 'gourmet', '#f6b3c1', 6], ['Ninho com Nutella', 'gourmet', '#e6d5b8', 6], ['Ovomaltine', 'gourmet', '#a4826b', 6], ['Prestígio', 'gourmet', '#6b3d22', 6], ['Pudim', 'gourmet', '#e8a94a', 6]
    ].map(function (x) { return { id: gelUid(), name: x[0], cat: x[1], price: x[3], photo: '', color: x[2], active: true }; });
    sheetDb.write(st);
  }
}
