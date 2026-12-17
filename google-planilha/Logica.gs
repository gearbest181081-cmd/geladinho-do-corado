/* Regras do sistema de geladinhos.
   O mesmo código roda no navegador (modo demonstração) e no Google Apps Script (versão online).
   db precisa ter: read() -> {config, people, entries} e write(state). */
function gelPhone(v){
  var d = String(v||"").replace(/\D/g,"");
  if(d.length>=12 && d.indexOf("55")===0) d = d.slice(2);
  if(d.length<10 || d.length>11) return "";
  return "55"+d;
}
function gelProduct(st,id){ return (st.products||[]).filter(function(x){ return x.id===id; })[0]; }
function gelUid(){ return Math.random().toString(36).slice(2,10); }
function gelPublic(st){
  return { config:{ price:Number(st.config.price)||0, pixKey:st.config.pixKey||"", name:st.config.name||"", city:st.config.city||"" },
           people: st.people.map(function(p){ return {id:p.id, name:p.name, avatar:p.avatar||""}; }), entries:[],
           products: (st.products||[]).slice() };
}
function gelHandle(db, call, a){
  a = a || {};
  var st = db.read();
  var price = Number(st.config.price)||0;
  var person = function(){ return st.people.filter(function(p){ return p.id===a.pid; })[0]; };
  var personView = function(){
    var v = gelPublic(st); v.entries = st.entries.filter(function(e){ return e.personId===a.pid; }); return v;
  };
  var isAdmin = String(a.adminPin)===String(st.config.adminPin);

  if(call==="public") return gelPublic(st);

  if(call==="cadastrar"){
    var nome = String(a.name||"").replace(/\s+/g," ").trim().slice(0,40);
    var fone = gelPhone(a.phone);
    var senha = String(a.pin||"").replace(/\D/g,"");
    if(nome.length<2) return {error:"Informe seu nome."};
    if(!fone) return {error:"Informe um WhatsApp válido, com DDD."};
    if(senha.length!==4) return {error:"A senha precisa ter 4 dígitos."};
    if(st.people.some(function(p){ return p.name.toLowerCase()===nome.toLowerCase(); })) return {error:"Já existe um cadastro com esse nome. Inclua o sobrenome."};
    if(st.people.some(function(p){ return p.phone===fone; })) return {error:"Esse WhatsApp já tem cadastro. Fale com a vendedora."};
    var np = {id:gelUid(), name:nome, pin:senha, phone:fone, at:Date.now()};
    st.people.push(np); db.write(st);
    a.pid = np.id;
    var v0 = gelPublic(st); v0.entries = []; v0.me = np.id; return v0;
  }

  if(call==="login" || call==="pegar" || call==="paguei" || call==="desfazer" || call==="avatar"){
    var p = person();
    if(!p || String(p.pin)!==String(a.pin)) return {error:"senha"};
    if(call==="pegar"){
      var q = Math.max(1, Math.min(20, Math.round(Number(a.qty)||1)));
      var pr = gelProduct(st, a.productId);
      if(a.productId && !pr) return {error:"Sabor não encontrado."};
      var unit = pr ? Number(pr.price)||price : price;
      st.entries.push({id:gelUid(),personId:p.id,type:"pegou",qty:q,amount:+(q*unit).toFixed(2),at:Date.now(),status:"ok",productId:pr?pr.id:"",productName:pr?pr.name:""});
      db.write(st);
    }
    if(call==="paguei"){
      var v = +(Number(a.amount)||0).toFixed(2);
      if(v>0){ st.entries.push({id:gelUid(),personId:p.id,type:"pagou",qty:0,amount:v,at:Date.now(),status:"pendente"}); db.write(st); }
    }
    if(call==="avatar"){
      if(a.remove) p.avatar="";
      else if(a.photoData && db.savePhoto) p.avatar = db.savePhoto(a.photoData, "avatar-"+p.name);
      db.write(st);
    }
    if(call==="desfazer"){
      var antes = st.entries.length;
      st.entries = st.entries.filter(function(e){ return !(e.id===a.id && e.personId===p.id && e.type==="pegou" && Date.now()-e.at < 10*60*1000); });
      if(st.entries.length!==antes) db.write(st);
    }
    return personView();
  }

  if(!isAdmin) return {error:"senha"};
  var full = function(){ return {config:st.config, people:st.people, entries:st.entries, products:st.products||[]}; };
  if(call==="admin") return full();
  if(call==="confirmar"){ st.entries.forEach(function(e){ if(e.id===a.id) e.status="ok"; }); }
  if(call==="recusar" || call==="apagar"){ st.entries = st.entries.filter(function(e){ return e.id!==a.id; }); }
  if(call==="anotar"){
    var val = Number(a.value)||0;
    if(val>0 && person()){
      if(a.type==="pegou"){ var qq=Math.round(val), pp=gelProduct(st,a.productId), uu=pp?Number(pp.price)||price:price;
        st.entries.push({id:gelUid(),personId:a.pid,type:"pegou",qty:qq,amount:+(qq*uu).toFixed(2),at:Date.now(),status:"ok",productId:pp?pp.id:"",productName:pp?pp.name:""}); }
      else st.entries.push({id:gelUid(),personId:a.pid,type:"pagou",qty:0,amount:+val.toFixed(2),at:Date.now(),status:"ok"});
    }
  }
  if(call==="addPessoa"){
    var n = String(a.name||"").trim();
    if(!n) return {error:"Digite o nome."};
    if(st.people.some(function(p){ return p.name.toLowerCase()===n.toLowerCase(); })) return {error:"Já tem alguém com esse nome."};
    var pin = String(a.pin||"").replace(/\D/g,"");
    if(pin.length!==4) pin = String(Math.floor(1000+Math.random()*9000));
    var ph = a.phone ? gelPhone(a.phone) : "";
    if(a.phone && !ph) return {error:"WhatsApp inválido. Use DDD + número."};
    st.people.push({id:gelUid(), name:n, pin:pin, phone:ph, at:Date.now()});
  }
  if(call==="delPessoa"){
    st.people = st.people.filter(function(p){ return p.id!==a.pid; });
    st.entries = st.entries.filter(function(e){ return e.personId!==a.pid; });
  }
  if(call==="config"){
    var c=a.config||{}, np=String(c.adminPin||"").replace(/\D/g,"");
    if(np.length!==4) return {error:"A senha da dona precisa ter 4 números."};
    st.config = {price:Number(c.price)||0, pixKey:String(c.pixKey||"").trim(), name:String(c.name||"").trim(), city:String(c.city||"").trim()||"SAO PAULO", adminPin:np};
  }
  if(call==="limpar"){ st.people=[]; st.entries=[]; }
  if(call==="produto"){
    var d=a.product||{}, nome=String(d.name||"").trim().slice(0,40);
    if(!nome) return {error:"Informe o nome do sabor."};
    st.products = st.products||[];
    var cur = d.id ? gelProduct(st,d.id) : null;
    if(!cur){ cur={id:gelUid(), photo:"", color:d.color||"#e3325f", active:true}; st.products.push(cur); }
    cur.name=nome; cur.cat = d.cat==="gourmet"?"gourmet":"fruta";
    cur.price = +(Number(d.price)||0).toFixed(2); if(!(cur.price>0)) return {error:"Informe o preço do sabor."};
    if(d.color) cur.color=String(d.color).slice(0,9);
    if(typeof d.active==="boolean") cur.active=d.active;
    if(d.photoData && db.savePhoto) cur.photo = db.savePhoto(d.photoData, nome);
    if(d.removePhoto) cur.photo="";
  }
  if(call==="emFalta"){ var px=gelProduct(st,a.id); if(px) px.active=!px.active; }
  if(call==="delProduto"){ st.products=(st.products||[]).filter(function(x){ return x.id!==a.id; }); }
  db.write(st);
  return full();
}
