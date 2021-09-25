setTimeout(function(){
  if(videoid()=="https://mega.nz/embed/" && nativof()=="" && hashed()==false){
    if(document.getElementById('load')){
      document.getElementsByTagName("body")[0].innerHTML = `
      <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.8.1/css/all.css" integrity="sha384-50oBUHEmvpQ+1lW4y57PTFmhCaXp0ML5d60M1M7uH2+nqUivzIebhndOJK28anvf" crossorigin="anonymous">
      <nav class="navbar">
        <a class="navbar-brand" href="https://otakustation.cf">
          <img class="imagelogo" src="https://cdn.glitch.com/529589e3-3f08-41f3-8e65-591b93869532%2Foslogo.png?v=1627848219800">
        </a>
        <div class="details" id="details" style="display:">
          <a class="discordp" href="https://discord.gg/SkAHKCBw2w">
            <i class="fab fa-discord"><label style="padding-left:5px;position:absolute;cursor:pointer;">Discord</label></i>
          </a>
          <a class="homep" href="https://otakustation.cf">Home</a>
          <a class="animesp" href="https://otakustation.cf/home/animes">Animes</a>
            <a href="https://otakustation.cf/watch/search" class="searchp">
              <img src="https://res.cloudinary.com/otakustation/image/upload/v1628985623/search-icon.png" style="height:25px;width:25px">
            </a>
           <hr class="divider">
        </div>
      </nav>
      <i style="color:white;padding-left:10px;position:relative;padding-top:15px" class="fas fa-arrow-left"><a href="#" onclick="listaep(anim())" style="color: white;font-size: 20px;padding-left:10px;">Página do Anime</a></i>
      <label style='color:white;text-align:center;display:block;font-size:20px;z-index:11;position:fixed;width:100%;top:40%'><strong>Este conteúdo ainda não foi adicionado ou houve algum problema. Contate-nos para solucionarmos o problema!</strong></label>
      `;
    }
  }else{
    if(document.getElementById('load')){
      if(!document.getElementById('loaderror')){
        var label = document.createElement('label');
        label.style.width = "100%";
        label.style.height = "100%";
        label.style.fontSize = "3vh";
        label.style.zIndex = "11";
        label.style.color = "white";
        label.style.position = "fixed";
        label.style.display = "block";
        label.style.textAlign = "center";
        label.style.top = "40%";
        label.id = "loaderror";
        label.innerHTML = "<label>Buscando video..</label>"
        document.body.insertBefore(label, document.getElementById('load'));
      }
    }
  }
}, 6500);
var playeratual = localStorage.getItem("playeratual")
var volume = localStorage.getItem("nativovolume")
if(!volume){
  localStorage.setItem("nativovolume",1)
}
var menu = document.querySelectorAll(".menu");
if (document.addEventListener) {
  document.addEventListener('contextmenu', function(e) {
    menu[0].style.display = 'block';
    menu[0].style.marginLeft = e.clientX + 'px';
    menu[0].style.marginTop = e.clientY + 'px';
    e.preventDefault();
  }, false);
  document.addEventListener("click",function(event){
      menu[0].style.display = "none";
      menu[0].style.marginLeft = "";
      menu[0].style.marginTop = "";
  },false);
} else {
  document.attachEvent('oncontextmenu', function() {
    menu[0].style.display = 'block';
    menu[0].style.marginLeft = e.clientX + 'px';
    menu[0].style.marginTop = e.clientY + 'px';
    window.event.returnValue = false;
  });
}
function includeHTML() {
    var elmnt = document.getElementById('animepage')
    var file = elmnt.getAttribute("anime-include-html");
    file = animn();
    if (file) {
      xhttp = new XMLHttpRequest();
      xhttp.onreadystatechange = function() {
        if (this.readyState == 4) {
          if (this.status == 200) {
            var response = this.responseText;
            elmnt.innerHTML = response;
            document.getElementsByClassName("episodios")[0].setAttribute("id", "episodios");
          }
          if (this.status == 404) {elmnt.innerHTML = "Ocorreu um erro de contato com nossa página!";}
          elmnt.removeAttribute("anime-include-html");
        }
      }
      xhttp.open("GET", file, true);
      xhttp.send();
      return;
    }
  }
  includeHTML();

function listaep(anime)
    {
        window.location.href = "https://otakustation.cf/watch/"+anime
    }
    function player(player)
    {
      var megab = document.getElementById('playerb2')
      var nativob = document.getElementById('playerb1')
      var mega = document.getElementById('videomega')
      var nativo = document.getElementById('nativovideo')
      if(nativof()=="" || (videoid()=="https://mega.nz/embed/" || videoid()=="")){
        alert("Este video não tem outros players!")
      }else{
        if(player=="mega"){
          megab.style.borderColor = "white";
          nativob.style.borderColor = "black";
          if(document.getElementById('videomega')){
            mega.style.display = "block";
            nativo.pause();
            nativo.style.display = "none";
            document.getElementById('nativo_container__videoelement').style.display = "none";
          }else{
            location.reload();
          }
          localStorage.setItem("playeratual","mega");
        }
        if(!nativof()==""){
          if(player=="nativo"){
            //document.getElementById('nativo_html5_api').style.display = "block";
            document.getElementById('nativo_container__videoelement').style.display = "block";
            megab.style.borderColor = "black";
            nativob.style.borderColor = "white";
            if(mega){
              mega.remove();
            }
            if(document.getElementById('nativovideo')){
              nativo.style.display = "block";
            }
            localStorage.setItem("playeratual","nativo");
          }
        }
        
      }
    }
    var episodes = ""
    var prev = ""
    var next = ""
    function prevbutton(){
      if(!prev==""){
        redirecionar(prev.substring(13,prev.length-1))
      }
    }
    function nextbutton(){
      if(!next==""){
        redirecionar(next.substring(13,next.length-1))
      }
    }
    function redirect(value){
        var id = value.split("'", 10)[1];
        var title = value.split("'", 10)[3];
        var nativo = value.split("'", 10)[5];
        var ep = value.split("'", 10)[7];
        var getInput = 'https://mega.nz/embed/' + id
        console.log(id)
        console.log(title)
        console.log(nativo)
        console.log(ep)
        console.log(getInput)
        redirecionar(`'${getInput}','${title}','${nativo}','${ep}'`)
        return(title,nativo,ep,getInput)
    }
    function redirecionar(value)
    {
        var id = value.split("'", 10)[1];
        var title = value.split("'", 10)[3];
        var nativo = value.split("'", 10)[5];
        var ep = value.split("'", 10)[7];
        var getInput = 'https://mega.nz/embed/' + id
        localStorage.setItem("video",getInput);
        localStorage.setItem("videotitle",title);
        localStorage.setItem("anime",anim());
        localStorage.setItem("episodio",ep)
        if(!nativo==""){
          localStorage.setItem("nativo",nativo);
        }else{
          localStorage.setItem("nativo","");
        }
        window.location.href = "https://otakustation.cf/watch/player"
    }
    var end = ""
    var badend = 0
    function ended(){
      document.getElementById('eps').innerHTML = end;
      badend=badend+1;
    }

    var epadd = 0;
    var current = "";
    function epinlist() {
      if(current=="" || current=="+"){
        if(document.getElementById(Number(epadd)+0.5)){
          var value = "";
          value=document.getElementById(Number(epadd)+0.5).getAttribute("onclick");
          end = end+`
          <button class="ep" id="ep" onclick="gotoanother(this.outerText)">
          ${document.getElementById(Number(epadd)+0.5).getElementsByTagName("label")[0].innerHTML}
          </button>
          `
          epadd=Number(epadd)+0.5;
          current="+";
          epinlist("");
        }else{
          if(document.getElementById(Number(epadd)+1)){
            var value = "";
            value=document.getElementById(Number(epadd)+1).getAttribute("onclick");
            end = end+`
            <button class="ep" id="ep" onclick="gotoanother(this.outerText)">
            ${document.getElementById(Number(epadd)+1).getElementsByTagName("label")[0].innerHTML}
            </button>
            `
            epadd=Number(epadd)+1;
            current="+";
            epinlist("");
          }else{
            if(current=="+"){
              ended();
              current="end";
            }else{
              current="-";
              epinlist("");
            }
          }
        }
      }
      if(current=="-"){
        if(document.getElementById(Number(epadd)-0.5)){
          var value = "";
          value=document.getElementById(Number(epadd)-0.5).getAttribute("onclick");
          end = end+`
          <button class="ep" id="ep" onclick="gotoanother(this.outerText)">
          ${document.getElementById(Number(epadd)-0.5).getElementsByTagName("label")[0].innerHTML}
          </button>
          `
          epadd=epadd-0.5;
          epinlist("");
        }else{
          if(document.getElementById(Number(epadd)-1)){
            var value = "";
            value=document.getElementById(Number(epadd)-1).getAttribute("onclick");
            end = end+`
            <button class="ep" id="ep" onclick="gotoanother(this.outerText)">
            ${document.getElementById(Number(epadd)-1).getElementsByTagName("label")[0].innerHTML}
            </button>
            `
            epadd=epadd-1;
            epinlist("");
          }else{
            ended();
            current="end";
          }
        }
      }
    }
    function eppage(div){
       var page = document.getElementById('animepage');
       page.style.display="none";
       if(div){
        if(div.innerHTML){
          episodes = div.innerHTML;
        }
       }
       if(document.getElementById("info18")){
        var s18 = document.createElement("div");
        s18.innerHTML = `
        <div class="s18"><label class="selo18"><i class="fas fa-exclamation-triangle" style="padding-bottom: 5px;padding-top: 3px;"></i></label><button class="infob18" id="infob18">18</button><div class="info18" id="info18"><label>Esta obra apresenta conteúdo não indicado para menores de 18 anos.</label></div></div>
        `
        document.body.insertBefore(s18, document.getElementById('title'));
        const b18 = document.getElementById('infob18');const i18 = document.getElementById('info18');b18.addEventListener('mouseenter', e => {i18.style.left = "0";});b18.addEventListener('mouseleave', e => {i18.style.left = "-1000px";});
       }
       if(document.getElementById("info16")){
        var s16 = document.createElement("div");
        s16.innerHTML = `
        <div class="s16"><label class="selo16"><i class="fas fa-exclamation-triangle" style="padding-bottom: 5px;padding-top: 3px;"></i></label><button class="infob16" id="infob16">16</button><div class="info16" id="info16"><label>Esta obra apresenta conteúdo não indicado para menores de 16 anos.</label></div></div>
        `
        document.body.insertBefore(s16, document.getElementById('title'));
        const b16 = document.getElementById('infob16');const i16 = document.getElementById('info16');b16.addEventListener('mouseenter', e => {i16.style.left = "0";});b16.addEventListener('mouseleave', e => {i16.style.left = "-1000px";});
       }
       if(document.getElementById("info14")){
        var s14 = document.createElement("div");
        s14.innerHTML = `
        <div class="s14"><label class="selo14"><i class="fas fa-exclamation-triangle" style="padding-bottom: 5px;padding-top: 3px;"></i></label><button class="infob14" id="infob14">14</button><div class="info14" id="info14"><label>Esta obra apresenta conteúdo não indicado para menores de 14 anos.</label></div></div>
        `
        document.body.insertBefore(s14, document.getElementById('title'));
        const b14 = document.getElementById('infob14');const i14 = document.getElementById('info14');b14.addEventListener('mouseenter', e => {i14.style.left = "0";});b14.addEventListener('mouseleave', e => {i14.style.left = "-1000px";});
       }
       if(document.getElementById("info12")){
        var s12 = document.createElement("div");
        s12.innerHTML = `
        <div class="s12"><label class="selo12"><i class="fas fa-exclamation-triangle" style="padding-bottom: 5px;padding-top: 3px;"></i></label><button class="infob12" id="infob12">12</button><div class="info12" id="info12"><label>Esta obra apresenta conteúdo não indicado para menores de 12 anos.</label></div></div>
        `
        document.body.insertBefore(s12, document.getElementById('title'));
        const b12 = document.getElementById('infob12');const i12 = document.getElementById('info12');b12.addEventListener('mouseenter', e => {i12.style.left = "0";});b12.addEventListener('mouseleave', e => {i12.style.left = "-1000px";});
       }
       if(document.getElementById("info10")){
        var s10 = document.createElement("div");
        s10.innerHTML = `
        <div class="s10"><label class="selo10"><i class="fas fa-exclamation-triangle" style="padding-bottom: 5px;padding-top: 3px;"></i></label><button class="infob10" id="infob10">10</button><div class="info10" id="info10"><label>Esta obra apresenta conteúdo não indicado para menores de 10 anos.</label></div></div>
        `
        document.body.insertBefore(s10, document.getElementById('title'));
        const b10 = document.getElementById('infob10');const i10 = document.getElementById('info10');b10.addEventListener('mouseenter', e => {i10.style.left = "0";});b10.addEventListener('mouseleave', e => {i10.style.left = "-1000px";});
       }
       if(document.getElementById("infoL")){
        var sL = document.createElement("div");
        sL.innerHTML = `
        <div class="sL"><label class="seloL"><i class="fas fa-exclamation-triangle" style="padding-bottom: 5px;padding-top: 3px;"></i></label><button class="infobL" id="infobL">L</button><div class="infoL" id="infoL"><label>Esta obra apresenta conteúdo indicado para todos os públicos.</label></div></div>
        `
        document.body.insertBefore(sL, document.getElementById('title'));
        const bL = document.getElementById('infobL');const iL = document.getElementById('infoL');bL.addEventListener('mouseenter', e => {iL.style.left = "0";});bL.addEventListener('mouseleave', e => {iL.style.left = "-1000px";});
       }
       var epcurrent = episode();
       if(epadd==0){
         epadd=epcurrent;
       }
       epinlist();

       
       if(document.getElementById(Number(epcurrent)-0.5)){
         prev = document.getElementById(Number(epcurrent)-0.5).getAttribute("onclick");
       }else{
        if(document.getElementById(Number(epcurrent)-1)){
         prev = document.getElementById(Number(epcurrent)-1).getAttribute("onclick");
        }else{
         document.getElementById("prev").style.opacity = 0.2;
        }
       }
       if(document.getElementById(Number(epcurrent)+0.5)){
         next = document.getElementById(Number(epcurrent)+0.5).getAttribute("onclick");
       }else{
         if(document.getElementById(Number(epcurrent)+1)){
          next = document.getElementById(Number(epcurrent)+1).getAttribute("onclick");
         }else{
          document.getElementById("next").style.opacity = 0.2;
         }
       }
       badend=badend+1;
    }
    function animn() {
      return "https://otakustation.cf/watch/"+localStorage.getItem("anime")+"/index.html"
    }
    var Nat = localStorage.getItem("nativo");
    var Another = "";
    var id = videoid()
    function episode() {  
      if(Another==""){
        return localStorage.getItem("episodio")
      }else{
        return Another;
      }
    }
    function anim() {  
      return localStorage.getItem("anime")
    }

    function videoid() {  
      if(H==false){
        return localStorage.getItem("video")
      }else{
        return id;
      }
    }
    function videotitle() {  
      return localStorage.getItem("videotitle")
    }
    if(nativof()=="" && hashed()==false){
      if(videoid()=="https://mega.nz/embed/"||videoid()==""){
      }else{
        if(document.getElementById('nativo_container__videoelement')){
          document.getElementById('nativo_container__videoelement').style.display = "none";
        }
        document.getElementById('playerb2').style.borderColor = "white";
        document.getElementById('playerb1').style.borderColor = "black";
        if(document.getElementById('videomega')){
          document.getElementById('videomega').style.display = "block";
        }
        if(document.getElementById('nativovideo')){
          document.getElementById('nativovideo').style.display = "none";
        }
        localStorage.setItem("playeratual","mega");
      }
    }
    if((videoid()=="https://mega.nz/embed/" || videoid()=="") && (nativof()=="")){
      document.getElementsByTagName("body")[0].innerHTML = `
      <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.8.1/css/all.css" integrity="sha384-50oBUHEmvpQ+1lW4y57PTFmhCaXp0ML5d60M1M7uH2+nqUivzIebhndOJK28anvf" crossorigin="anonymous">
      <nav class="navbar">
        <a class="navbar-brand" href="https://otakustation.cf">
          <img class="imagelogo" src="https://cdn.glitch.com/529589e3-3f08-41f3-8e65-591b93869532%2Foslogo.png?v=1627848219800">
        </a>
        <div class="details" id="details" style="display:">
          <a class="discordp" href="https://discord.gg/SkAHKCBw2w">
            <i class="fab fa-discord"><label style="padding-left:5px;position:absolute;cursor:pointer;">Discord</label></i>
          </a>
          <a class="homep" href="https://otakustation.cf">Home</a>
          <a class="animesp" href="https://otakustation.cf/home/animes">Animes</a>
            <a href="https://otakustation.cf/watch/search" class="searchp">
              <img src="https://res.cloudinary.com/otakustation/image/upload/v1628985623/search-icon.png" style="height:25px;width:25px">
            </a>
           <hr class="divider">
        </div>
      </nav>
      <i style="color:white;padding-left:10px;position:relative;padding-top:15px" class="fas fa-arrow-left"><a href="#" onclick="listaep(anim())" style="color: white;font-size: 20px;padding-left:10px;">Página do Anime</a></i>
      <label style='color:white;text-align:center;display:block;font-size:20px;z-index:11;position:fixed;width:100%;top:40%'><strong>Este conteúdo ainda não foi adicionado ou houve algum problema. Contate-nos para solucionarmos o problema!</strong></label>
      `;
      if(document.getElementById("load")){
        document.getElementById("load").remove()
        }
        if(document.getElementById("loaderror")){
        document.getElementById("loaderror").remove()
        }
        if(document.getElementById("nativo_container__videoelement")){
        document.getElementById("nativo_container__videoelement").remove()
        }
        if(document.getElementById("eps")){
        document.getElementById("eps").remove()
      }
    }
    var title = videotitle()
    var nid = nativof()

    var hash = document.location.hash;
    var Hepisode = "";
    var Htitle = "";
    var Hept = "";
    var HEP = 0;
    var H = false;

    function nativof() {
      if(H==false){
        return localStorage.getItem("nativo");
      }else{
        return Nat;
      }
    }
    
    function hashed()
    {
      return H;
    }

    var locall = 0;

    if(hash){
      hash=hash.substring(2, hash.length);
      hash=hash.split("/");
      Htitle="https://otakustation.cf/watch/"+hash[0]+"/index.html";
      Hepisode=hash[1];
      var Hanime = document.createElement("div");
      document.body.insertBefore(Hanime, document.getElementsByClassName("menu")[0]);
      Hanime.className="Hanime";
      Hanime.id="Hanime";

      if (Htitle) {
          xhttp = new XMLHttpRequest();
          xhttp.onreadystatechange = function() {
            if (this.readyState == 4) {
              if (this.status == 200) {
                var response = this.responseText;
                Hanime.innerHTML = response;
                Hanime.style.display="none";
                Hepisode = document.getElementById(Hepisode);
                H=true;
              }
              if (this.status == 404) {Hanime.innerHTML = "Não encontramos o anime indicado no link inserido.";}
            }
          }
          xhttp.open("GET", Htitle, true);
          xhttp.send();
        }
      
    }else{
      locall=2;
      if(videoid()!="https://mega.nz/embed/" && videoid()!="" && nativof()=="" && hashed()==false){
        localStorage.setItem("playeratual", "mega");
        playeratual="mega";
      }
    }

    function gotoanother(text){
      var regex = /\d+/g;
      var string = text;
      var matches = string.match(regex);  // creates array from matches
      //console.log(matches);
      //text=text.split(" ");
      //text=text[text.length-1];
      if(HEP==1 || HEP==2){
        document.location.href="https://otakustation.cf/watch/player/#/"+hash[0]+"/"+matches[matches.length-1];
        document.location.reload();
      }else{
        document.location.href="https://otakustation.cf/watch/player/#/"+anim()+"/"+matches[matches.length-1];
        document.location.reload();
      }
    }

    localStorage.setItem("nativov", nid);

    var checkExistS = setInterval(function() {
      if(H==true){
        if(document.getElementById(hash[1])){
          if(HEP==0){
            HEP=1;
          }
        }
      }
      if(locall==2){
        eppage(document.getElementsByClassName("episodios")[0]);
        locall=0;
      }
      if(HEP==1){
        HEP=2;
        //console.log(document.getElementsByClassName("episodios")[0]);
        var epn = document.getElementById(hash[1]);
        id = epn.getAttribute("onclick").split("'")[1];
        nid = epn.getAttribute("onclick").split("'")[5];
        if(nid==""&&id!=""){
          playeratual="mega";
          document.getElementById("videomega").outerHTML = `<iframe class="videomega" id="videomega" width="90%" height="75%" frameborder="0" src="https://mega.nz/embed/`+id+`?autoplay=0&amp;fs=1&amp;iv_load_policy=3&amp;showinfo=0&amp;rel=0&amp;cc_load_policy=0&amp;start=0" allowfullscreen="" controls="controls" autoplay="autoplay" style="display: block;">
</iframe>`
        }
        if(nid!=""&&id==""){
          playeratual="nativo";
          document.getElementById("videomega").style.display = "none";
        }
        Hept=document.getElementsByClassName("animeinf")[0].getElementsByTagName("strong")[0].outerText+" - Episódio "+hash[1];
        title=Hept;
        localStorage.setItem("nativov", nid);
        localStorage.setItem("anime", hash[0]);
        Nat=nid;
        document.getElementById('title').innerHTML = title
        Another=hash[1];
        locall=2;
      }
    }, 1);
    document.getElementById('title').innerHTML = title
    var nativovideo = nid
    if(nid.substring(0,4)=="http"){
      //document.getElementById('videonativo').src = nid
    }else{
      //document.getElementById('videonativo').src = "https://cdn.glitch.com/"+nid
    }
    document.getElementById('videomega').src = videoid()+"?autoplay=0&fs=1&iv_load_policy=3&showinfo=0&rel=0&cc_load_policy=0&start=0"
    var video = document.getElementsByClassName('logo-container')[0]
    var auded = false;
    var timed = false;
    var checkExist = setInterval(function() {
      if(badend>1){
        if(document.getElementById('animepage')){
          document.getElementById('animepage').remove();
        }
      }
      if(document.getElementById('nativovideo')){
        if(document.getElementById('nativovideo').duration>0){
          if(document.getElementById('load')){
            document.getElementById('load').remove();
          }
          if(document.getElementById('loaderror')){
            document.getElementById('loaderror').remove();
          }
        }
      }else{
        if(nativof()==""||hashed()==true){
          if(document.getElementById('load')){
            document.getElementById('load').remove();
          }
          if(document.getElementById('loaderror')){
            document.getElementById('loaderror').remove();
          }
        }
      }
          if(document.getElementById('nativovideo')){
            if(document.getElementById('title').innerHTML == videotitle()){
              if(localStorage.getItem(anim()+"ep"+episode())){
                if(document.getElementById("nativovideo").currentTime>0){
                  if(timed==false){
                    timed=true;
                    document.getElementById("nativovideo").currentTime = localStorage.getItem(anim()+"ep"+episode());
                  }
                }
              }else{
                if(timed==false){
                  timed=true;
                }
              }
            }else{
              if(H==true){
                if(localStorage.getItem(hash[0]+"ep"+hash[1])){
                  if(document.getElementById("nativovideo").currentTime>0){
                    if(timed==false){
                      timed=true;
                      document.getElementById("nativovideo").currentTime = localStorage.getItem(hash[0]+"ep"+hash[1]);
                    }
                  }
                }else{
                  if(timed==false){
                    timed=true;
                  }
                }
              }
            }
            if(document.getElementById("nativovideo").currentTime>5){
              if(document.getElementById('title').innerHTML == videotitle()){
                if(localStorage.getItem(anim()+"ep"+episode())){
                  localStorage.setItem(anim()+"ep"+episode(),document.getElementById("nativovideo").currentTime);
                }else{
                  localStorage.setItem(anim()+"ep"+episode(),document.getElementById("nativovideo").currentTime);
                }
              }else{
                if(H==true){
                  if(localStorage.getItem(hash[0]+"ep"+hash[1])){
                    localStorage.setItem(hash[0]+"ep"+hash[1],document.getElementById("nativovideo").currentTime);
                  }else{
                    localStorage.setItem(hash[0]+"ep"+hash[1],document.getElementById("nativovideo").currentTime);
                  }
                }
              }
            }
            if(localStorage.getItem("nativovolume")){
              if(localStorage.getItem("nativovolume")==document.getElementById('nativovideo').volume){
              }else{
                if(document.getElementById("nativovideo").currentTime>0){
                  if(auded==false){
                    auded=true;
                    document.getElementById('nativovideo').volume = localStorage.getItem("nativovolume");
                  }
                  localStorage.setItem("nativovolume",document.getElementById('nativovideo').volume);
                }
              }
            }
          }
      if(playeratual=="nativo"){
        if(!nativof()==""){
          if(document.getElementById('nativovideo')){
            if(document.getElementById('nativovideo').hasAttribute('display')==false){
              document.getElementById('nativovideo').style.display="block";
              document.getElementById('nativo_container__videoelement').style.display = "block";
              if(document.getElementById('videomega')){
                document.getElementById('videomega').remove()
              }
              document.getElementById('playerb2').style.borderColor = "black";
              document.getElementById('playerb1').style.borderColor = "white";
            }else{
              if(document.getElementById('nativovideo').style.display=="none"){
                document.getElementById('nativovideo').style.display="block";
                document.getElementById('nativo_container__videoelement').style.display = "block";
                if(document.getElementById('videomega')){
                  document.getElementById('videomega').remove()
                }
                document.getElementById('playerb2').style.borderColor = "black";
                document.getElementById('playerb1').style.borderColor = "white";
              }else{
              }
            }
          }
        }
       }else{
         if(playeratual=="mega"){
           if(videoid()=="https://mega.nz/embed/"||videoid()==""){
           }else{
             if(document.getElementById('videomega')){
               if(document.getElementById('videomega').hasAttribute('display')==false){
                document.getElementById('videomega').style.display="block";
                if(document.getElementById('nativovideo')){
                  document.getElementById('nativovideo').pause()
                  document.getElementById('nativovideo').style.display = "none";
                }
                document.getElementById('nativo_container__videoelement').style.display = "none";
                document.getElementById('playerb2').style.borderColor = "white";
                document.getElementById('playerb1').style.borderColor = "black";
              }else{
                if(videoid()=="https://mega.nz/embed/"||videoid()==""){
                }else{
                  if(document.getElementById('videomega').style.display=="none"){
                    document.getElementById('videomega').style.display="block";
                    if(document.getElementById('nativovideo')){
                      document.getElementById('nativovideo').pause()
                      document.getElementById('nativovideo').style.display = "none";
                    }
                    document.getElementById('nativo_container__videoelement').style.display = "none";
                    document.getElementById('playerb2').style.borderColor = "white";
                    document.getElementById('playerb1').style.borderColor = "black";
                  }
                }
              }
             }
           }
           
         }
       }
    }, 100); // check every 100ms
