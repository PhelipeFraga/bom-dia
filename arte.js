// Arte do topo da tela Hoje: céu (fundo), estrelas animadas, lua com a fase real e nuvens realistas desenhadas em SVG.
(function(){
  const SINODICO=29.530588853, LUA_NOVA_REF=Date.UTC(2000,0,6,18,14);
  const faseLua=d=>((((d-LUA_NOVA_REF)/864e5)%SINODICO)+SINODICO)%SINODICO/SINODICO;
  const nomeFase=p=>['Lua nova','Lua crescente','Quarto crescente','Crescente gibosa','Lua cheia','Minguante gibosa','Quarto minguante','Lua minguante'][Math.round(p*8)%8];

  // Lua realista: disco com relevo suave + sombra do lado escuro. Hemisfério sul: a crescente acende à esquerda.
  function lua(p){
    const cx=100,cy=100,r=46,crescente=p<.5,q=crescente?p:1-p,c=Math.cos(2*Math.PI*q),rx=Math.abs(c)*r,sw=c>=0?0:1;
    const d=`M${cx} ${cy-r} A${r} ${r} 0 0 0 ${cx} ${cy+r} A${rx.toFixed(2)} ${r} 0 0 ${sw} ${cx} ${cy-r}Z`;
    return `<svg viewBox="0 0 200 200" class="lua"><defs>
      <radialGradient id="lg" cx="38%" cy="34%" r="75%"><stop offset="0" stop-color="#fffdf6"/><stop offset=".6" stop-color="#e6e2d6"/><stop offset="1" stop-color="#bcb7a8"/></radialGradient>
      <radialGradient id="lb"><stop offset="0" stop-color="#ffe9cc" stop-opacity=".4"/><stop offset=".55" stop-color="#ffd9a8" stop-opacity=".12"/><stop offset="1" stop-color="#ffd9a8" stop-opacity="0"/></radialGradient></defs>
      <circle cx="${cx}" cy="${cy}" r="96" fill="url(#lb)"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#lg)"/>
      <circle cx="84" cy="86" r="8" fill="#000" opacity=".06"/><circle cx="114" cy="114" r="11" fill="#000" opacity=".05"/>
      <circle cx="110" cy="80" r="5" fill="#000" opacity=".07"/><circle cx="88" cy="118" r="6" fill="#000" opacity=".05"/><circle cx="124" cy="96" r="3.5" fill="#000" opacity=".06"/>
      <path d="${d}" fill="#12294a" fill-opacity=".93"${crescente?` transform="translate(${2*cx} 0) scale(-1 1)"`:''}/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e3ebff" stroke-opacity=".22" stroke-width="1.2"/></svg>`;
  }

  // Nuvem realista: círculos com luz em cima e sombra embaixo, borda quebrada por ruído (como vapor).
  // Cores: [luz, meio, sombra, nuvem de trás]
  const TONS={dia:['#ffffff','#dbe6f3','#8ea6c4','#b3c5db'],noite:['#fff3e2','#a5b0c6','#3a4c6d','#5b6c8c'],
    chuvaDia:['#eef2f7','#a9b6c8','#58697f','#75869c'],chuvaNoite:['#d9dfe9','#8492aa','#2f3f5b','#4b5c79']};
  const sol=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*3.4}" fill="url(#aSolLuz)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#aSol)"/>`;
  const luaEm=(p,x,y,r)=>`<svg x="${x-100*r/46}" y="${y-100*r/46}" width="${200*r/46}" height="${200*r/46}" viewBox="0 0 200 200" style="position:static">${lua(p).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`;
  function nuvem(tom,tr){
    return `<g transform="${tr||''}"><g filter="url(#aVapor)"><g fill="url(#aTras)"><circle cx="110" cy="87" r="26"/><ellipse cx="103" cy="107" rx="50" ry="18"/></g>
      <g fill="url(#aNuvem)"><ellipse cx="61" cy="111" rx="56" ry="20"/><circle cx="35" cy="99" r="21"/><circle cx="63" cy="81" r="33"/><circle cx="95" cy="97" r="24"/></g></g></g>`;
  }
  const gotas=(n,len)=>Array.from({length:n},(_,i)=>{const x=34+i*(84/(n-1)),y=132+(i%2)*7;
    return `<line class="gt" style="animation-delay:${-(i*.37%1.1).toFixed(2)}s" x1="${x}" y1="${y}" x2="${x-len*.3}" y2="${y+len}"/>`}).join('');
  const raio='<path class="rz" d="M80 118l-17 27h12l-6 23 23-31H79l9-19z" fill="#ffd98a"/>';
  const bruma='<g filter="url(#aBruma)" fill="#dfe7f2"><rect class="bm" x="14" y="122" width="112" height="7" rx="3.5" opacity=".55"/><rect class="bm b2" x="34" y="138" width="108" height="7" rx="3.5" opacity=".4"/><rect class="bm" x="22" y="153" width="84" height="6" rx="3" opacity=".28"/></g>';
  function cena(tom,miolo){
    const t=TONS[tom];
    return `<svg class="ic-arte" viewBox="0 0 170 170" aria-hidden="true"><defs>
      <filter id="aVapor" x="-30%" y="-40%" width="160%" height="180%"><feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="5" seed="4"/><feDisplacementMap in="SourceGraphic" scale="34" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur stdDeviation="1.4"/></filter>
      <filter id="aBruma" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="2.6"/></filter>
      <linearGradient id="aNuvem" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t[0]}"/><stop offset=".5" stop-color="${t[1]}"/><stop offset="1" stop-color="${t[2]}"/></linearGradient>
      <linearGradient id="aTras" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t[1]}"/><stop offset=".6" stop-color="${t[3]}"/><stop offset="1" stop-color="${t[2]}"/></linearGradient>
      <radialGradient id="aSol" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#fffbe8"/><stop offset=".55" stop-color="#ffe29a"/><stop offset="1" stop-color="#ffc35a"/></radialGradient>
      <radialGradient id="aSolLuz"><stop offset="0" stop-color="#fff0c4" stop-opacity=".75"/><stop offset=".35" stop-color="#ffe0a0" stop-opacity=".28"/><stop offset="1" stop-color="#ffe0a0" stop-opacity="0"/></radialGradient></defs>${miolo}</svg>`;
  }

  // Céu de cada situação, da tela inteira: cor viva no topo, escurecendo no mesmo tom até embaixo
  // (os cartões de vidro ficam por cima). A luz do sol ou da lua fica no canto da arte.
  function fundo(tipo){
    const F={
      sol:'radial-gradient(62% 26% at 84% 14%,rgba(255,226,170,.42),rgba(255,226,170,0) 75%),linear-gradient(180deg,#1a4a8a 0%,#2a619f 20%,#1c4880 42%,#102c56 68%,#081833 100%)',
      aurora:'radial-gradient(62% 26% at 80% 15%,rgba(255,214,160,.45),rgba(255,214,160,0) 75%),linear-gradient(180deg,#14305c 0%,#2f5484 16%,#8f8572 30%,#3a4c70 46%,#142b52 70%,#081833 100%)',
      nuvem:'radial-gradient(62% 26% at 84% 14%,rgba(255,240,210,.2),rgba(255,240,210,0) 75%),linear-gradient(180deg,#33527e 0%,#4a6a95 20%,#2f4d78 42%,#172f55 68%,#091a36 100%)',
      chuva:'linear-gradient(180deg,#22385a 0%,#334d74 22%,#223a60 44%,#122444 70%,#08152c 100%)',
      noite:'radial-gradient(62% 26% at 84% 14%,rgba(255,214,160,.13),rgba(255,214,160,0) 75%),linear-gradient(180deg,#050f26 0%,#0c2146 26%,#102a56 46%,#0a1d3d 72%,#050e20 100%)',
      noiteNuvem:'radial-gradient(62% 26% at 84% 18%,rgba(255,214,160,.15),rgba(255,214,160,0) 75%),linear-gradient(180deg,#07152f 0%,#0e264d 28%,#112b58 46%,#0a1e3f 72%,#050f22 100%)',
      temporal:'linear-gradient(180deg,#08152b 0%,#122746 26%,#122845 46%,#0a1a33 72%,#050d1c 100%)'};
    return F[tipo];
  }

  // arteTempo(codigoWMO, ehDia, data) → {html da arte, fundo do céu, quantas estrelas, chuva?, raio?, legenda}
  window.arteTempo=function(code,dia,data){
    data=data||new Date();
    const chuva=(code>=51&&code<=67)||(code>=80&&code<=82),temporal=code>=95,nevoa=code===45||code===48;
    let html='',tipo,estrelas=0,legenda='';
    const p=faseLua(data);
    const astro=(x,y,r)=>dia?sol(x,y,r):luaEm(.5,x,y,r); // atrás das nuvens, a lua aparece inteira; a fase real fica no céu aberto
    if(temporal){html=cena(dia?'chuvaDia':'chuvaNoite',nuvem(dia?'chuvaDia':'chuvaNoite','translate(0 -22)')+gotas(6,15)+raio);tipo='temporal'}
    else if(chuva){const tom=dia?'chuvaDia':'chuvaNoite';
      html=cena(tom,(code>=80?astro(112,38,22):'')+nuvem(tom,'translate(0 -18)')+(code<=57?gotas(5,7):gotas(7,15)));tipo=dia?'chuva':'temporal'}
    else if(nevoa){const tom=dia?'dia':'noite';html=cena(tom,astro(97,45,23)+nuvem(tom,'translate(0 -16)')+bruma);tipo=dia?'nuvem':'noiteNuvem';estrelas=dia?0:30}
    else if(code===3){const tom=dia?'dia':'noite';html=cena(tom,astro(97,53,24)+nuvem(tom));tipo=dia?'nuvem':'noiteNuvem';estrelas=dia?0:40}
    else if(code===2){
      if(dia){html=cena('dia',sol(98,58,32)+nuvem('dia','translate(8 36) scale(.78)'));tipo='sol'}
      else{html=cena('noite',luaEm(p,98,58,32)+nuvem('noite','translate(8 36) scale(.78)'));tipo='noite';estrelas=110;legenda=nomeFase(p)}
    }else{
      if(dia){html=cena('dia',sol(90,80,38));tipo='sol'}
      else{html=lua(p);tipo='noite';estrelas=180;legenda=`${nomeFase(p)} · ${Math.round((1-Math.cos(2*Math.PI*p))/2*100)}% iluminada`}
    }
    // Das 5h às 8h, céu limpo ou com poucas nuvens ganha a cor do amanhecer
    const h=data.getHours();
    if(tipo==='sol'&&h>=5&&h<8)tipo='aurora';
    return{html,fundo:fundo(tipo),tipo,estrelas,chuva:chuva||temporal,raio:temporal,legenda};
  };

  // Ícone pequeno (24 horas, 7 e 14 dias): mesma luz da arte grande, em desenho simples que lê bem em 32 px
  let nIc=0;
  window.iconeTempo=function(code,dia){
    const k='q'+(nIc++),chuva=(code>=51&&code<=67)||(code>=80&&code<=82),temporal=code>=95,nevoa=code===45||code===48,molhado=chuva||temporal;
    const t=TONS[molhado?'chuvaDia':'dia'],cheio=code<=1,poucas=code===2||(code>=80&&code<=82);
    const astro=(x,y,r)=>dia?`<circle cx="${x}" cy="${y}" r="${r*1.7}" fill="#ffd98a" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${k}s)"/>`
      :`<path transform="translate(${x} ${y}) scale(${r/8})" d="M2.5-8A8 8 0 1 0 8 3.2 6.6 6.6 0 0 1 2.5-8z" fill="#f1ead9"/>`;
    const y=molhado||nevoa?-3:0;
    const nv=`<g transform="translate(0 ${y})">${poucas?'':`<path d="M21 15a5.5 5.5 0 0 1 10.6 1.6A4 4 0 0 1 31 24.500H20z" fill="${t[3]}" opacity=".85"/>`}<path d="M9.500 28a5.700 5.700 0 0 1-.6-11.370A7.800 7.800 0 0 1 23.700 15.600 6.300 6.300 0 0 1 24 28z" fill="url(#${k}n)"/></g>`;
    const g=(x,c)=>`<path d="M${x} 27.500l-1.300 4" stroke="${c}" stroke-width="1.900" stroke-linecap="round"/>`;
    const baixo=temporal?'<path d="M17.500 24l-4 6h3l-1.500 5 5.500-7h-3.200l2-4z" fill="#ffd98a"/>'+g(10,'#8fd0ff')+g(25,'#8fd0ff')
      :chuva?g(11,'#8fd0ff')+g(17,'#8fd0ff')+g(23,'#8fd0ff'):nevoa?'<path d="M7 29h17M12 32.500h15" stroke="#cfd9e6" stroke-width="1.800" stroke-linecap="round" opacity=".75"/>':'';
    return `<svg viewBox="0 0 36 36" aria-hidden="true"><defs><linearGradient id="${k}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t[0]}"/><stop offset=".5" stop-color="${t[1]}"/><stop offset="1" stop-color="${t[2]}"/></linearGradient><radialGradient id="${k}s" cx="40%" cy="36%" r="72%"><stop offset="0" stop-color="#fff6d6"/><stop offset="1" stop-color="#ffc35a"/></radialGradient></defs>${cheio?astro(18,18,8.5):(poucas?astro(24,11+y/2,6.2):'')+nv+baixo}</svg>`;
  };

  // Estrelas: tamanhos e brilhos variados, piscando; uma estrela cadente de vez em quando
  window.ceuEstrelado=function(canvas,n){
    const cx=canvas.getContext('2d'),dpr=devicePixelRatio||1;
    canvas.width=canvas.offsetWidth*dpr;canvas.height=canvas.offsetHeight*dpr;
    const W=canvas.width,H=canvas.height;
    const E=Array.from({length:n},()=>{const big=Math.random()<.08;return{x:Math.random()*W,y:Math.pow(Math.random(),1.4)*H*.85,
      r:(big?1.4+Math.random()*.9:.35+Math.random()*.8)*dpr,b:.35+Math.random()*.65,f:.4+Math.random()*1.6,o:Math.random()*6.3,big}});
    let cadente=null,prox=performance.now()+3000+Math.random()*5000;
    (function quadro(t){
      cx.clearRect(0,0,W,H);
      for(const e of E){const a=e.b*(.55+.45*Math.sin(t/1000*e.f+e.o));cx.globalAlpha=a;cx.fillStyle='#fff';
        cx.beginPath();cx.arc(e.x,e.y,e.r,0,7);cx.fill();
        if(e.big){cx.globalAlpha=a*.25;cx.beginPath();cx.arc(e.x,e.y,e.r*3.2,0,7);cx.fill()}}
      if(!cadente&&t>prox){cadente={x:W*(.1+Math.random()*.6),y:H*(.05+Math.random()*.25),t0:t}}
      if(cadente){const k=(t-cadente.t0)/900;if(k>1){cadente=null;prox=t+6000+Math.random()*9000}else{
        const x=cadente.x+k*140*dpr,y=cadente.y+k*60*dpr,g=cx.createLinearGradient(x-70*dpr,y-30*dpr,x,y);
        g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,`rgba(255,255,255,${(1-k)*.9})`);
        cx.globalAlpha=1;cx.strokeStyle=g;cx.lineWidth=1.4*dpr;cx.beginPath();cx.moveTo(x-70*dpr,y-30*dpr);cx.lineTo(x,y);cx.stroke()}}
      cx.globalAlpha=1;requestAnimationFrame(quadro);
    })(performance.now());
  };
  window.faseLua=faseLua;window.luaSVG=lua;window.nomeFase=nomeFase;
})();
