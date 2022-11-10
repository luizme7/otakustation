document.all[0].innerHTML = `
    <head>
	<meta id="Viewport" name="viewport" content="initial-scale=1, maximum-scale=1, minimum-scale=1, user-scalable=no"><script type="text/javascript">$(function(){if( /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent) ) {var ww = ( $(window).width() < window.screen.width ) ? $(window).width() : window.screen.width; var mw = 480; var ratio =  ww / mw; if( ww < mw){ $('#Viewport').attr('content', 'initial-scale=' + ratio + ', maximum-scale=' + ratio + ', minimum-scale=' + ratio + ', user-scalable=yes, width=' + ww);}else{ $('#Viewport').attr('content', 'initial-scale=1.0, maximum-scale=2, minimum-scale=1.0, user-scalable=yes, width=' + ww);}}});</script>
	<title></title>
	<link rel="stylesheet" type="text/css" href="https://www.otakustation.cf/css/anime.css">
	<link rel="canonical" href="https://otakustation.cf/">
	<link rel="apple-touch-icon" sizes="180x180" href="https://res.cloudinary.com/otakustation/image/upload/v1628712370/icon/apple-touch-icon.png">
	<link rel="icon" type="image/png" sizes="32x32" href="https://res.cloudinary.com/otakustation/image/upload/v1628712369/icon/favicon-32x32.png">
	<link rel="icon" type="image/png" sizes="16x16" href="https://res.cloudinary.com/otakustation/image/upload/v1628712369/icon/favicon-16x16.png">
	<link rel="manifest" href="https://res.cloudinary.com/otakustation/raw/upload/v1628712689/icon/site.webmanifest">
	<meta name="description" content="Otakustation, os melhores animes aqui! Aqui você encontra o melhor do Japão! ©2022 Otakustation, Todos os copyrights reservados.">
	<meta property="title" content="Otakustation">
    </head>
    <body onselectstart="return false" ondragstart="return false" id="top">
        <div style="display: none" id="hideAll"></div>
        <link rel="stylesheet" href="https://use.fontawesome.com/releases/v6.2.0/css/all.css" integrity="sha384-50oBUHEmvpQ+1lW4y57PTFmhCaXp0ML5d60M1M7uH2+nqUivzIebhndOJK28anvf" crossorigin="anonymous">
        <nav class="navbar">
            <a class="navbar-brand" href="https://otakustation.cf">
                <label class="logo pointer xweight">
                    Otakustation
                </label>
            </a>
            <div class="details" id="details">
                <div class="searchtext" style="background: none;">
                    <div class="searchp" onclick="searchbutton()">
                        <img src="https://res.cloudinary.com/otakustation/image/upload/v1628985623/search-icon.png">
                    </div>
                    <form class="searchinputdiv" method="get" action="/search" id="header-search">
                        <input type="text" name="name" id="searchfor" class="searchby" placeholder="Buscar..." autocomplete="off">
                    </form>
                </div>
            </div>
        </nav>
        <div class="s s12" id="sage">
            <button class="infob b12" id="infob b12">12</button>
        </div>
        <div class="animeinf">
            <div class="wflex">
                <div class="Banner1">
		            <div class="imgcontainer">
                    	<img class="imgbanner" src="">
		    	        <div class="effectbanner"></div>
		            </div>
                </div>
                <div class="NameInfo1">
                    <div class="Nameflow">
                        <label class="text AnimeTitle" id="AnimeTitle" style="text-transform: uppercase;">
                            <strong></strong>
                        </label>
                        <label class="text JName" id="JName">
                            
                        </label>
                    </div>
                    <div class="InitPlay">
                        <button></button>
                        <img src="https://cdn0.iconfinder.com/data/icons/google-material-design-3-0/48/ic_play_circle_filled_white_48px-512.png">
                    </div>
                <div></div>
                <div class="unset">
                    <label class="text temp">
                        <strong></strong>
                    </label>
                    <label class="grey detail" id="release">
                        <strong></strong>
                    </label>
                    <label class="grey detail" id="time">
                        <strong></strong>
                    </label></div>
                </div>
            </div>
            <div class="Desc">
                <div class="dspace">
                    <div class="infos">
                        <div class="wflex L1">
                            <label class="text topic absolute margin-left1vw">
                                <strong>Estúdio:</strong>
                                <label class="topic-text" id="studio1">
                                    
                                </label>
                                <label class="topic-text" id="studio2">
                                    
                                </label>
                            </label>
                            <label class="text topic absolute margin-left35P">
                                <strong>Áudio:</strong>
                                <label class="topic-text">
                                    Legendado
                                </label>
                                <label class="topic-text" id="dubled">
                                    
                                </label>
                            </label>
                            <label class="text topic margin-left70P">
                                <strong>Episódios:</strong>
                                <label class="topic-text" id="episode">
                                    
                                </label>
                                <label class="topic-text" id="episodem">
                                    
                                </label>
                            </label>
                        </div>
                        <div class="wflex L2">
                            <label class="text topic absolute margin-left1vw">
                                <strong>Status do Anime:</strong>
                                <label class="topic-text" id="animestatus">
                                    
                                </label>
                            </label>
                            <label class="text topic absolute margin-left35P">
                                <strong>Dia de Exibição:</strong>
                                <label class="topic-text" id="day">
                                    
                                </label>
                            </label>
                            <label class="text topic margin-left70P">
                                <strong>Ano:</strong>
                                <label class="topic-text" id="daterelease1">
                                    
                                </label>
                                <label class="topic-text" id="daterelease2">
                                    
                                </label>
                            </label>
                        </div>
                        <label class="text margin-left1vw sinopse">
                            <strong>Sinopse:</strong>
                            <label class="topic-text justify padding-right12P" id="desc">
                            </label>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    <div class="playerselect" id="playerselect" onclick="this.style.display" style="display: none;">
        <div class="playerdiv" style="display: block;height: calc(5.1vh + 5.1vw);">
            <div class="playertype">
                <label class="playertitle">
                    <strong>Player:</strong>
                </label>
            </div>
            
            <div class="playerview">
                <button class="playerep" id="auto" onclick="#">
                    <label class="playervtitle">
                        <strong>Automático</strong>
                    </label>
                    <label class="playervtext">
                        <strong>999 Episódios</strong>
                    </label>
                </button>
            </div>
        </div>
        
        <div class="playerdiv" style="height: calc(30vh + 30vw);">
            <div class="playertype">
                <label class="playertitle">
                    <strong>Episódio:</strong>
                </label>
            </div>
            
            <div class="playerview" id="episodes_play" style="height: calc(28vh + 28vw);">
                <button class="playerep epselected" id="ep_1" onclick="selected_ep='1'">
                    <label class="playervtitle">
                        <strong>Reproduzir</strong>
                    </label>
                    <label class="playervtext">
                        <strong>Episódio 1</strong>
                    </label>
                </button>
            </div>
        </div>
    </div>
	<label class="text" style="padding-left: 1vw;font-size: calc(1.05vw + 1.05vh);position: relative;top: 5vh;">Mais conteúdo para você:</label>
	<div class="recomended" id="recomendedAnime"></div>
    </body>
    `

var selected_ep = "1"
var sep_ = "1"
var sb = false;
function searchbutton(){
    if(sb == false){
        sb = true
        document.getElementsByClassName("searchinputdiv")[0].style = "width: 100%;"
    } else {
        sb = false
        document.getElementsByClassName("searchinputdiv")[0].style = "width: 0%;"
    }
}
document.getElementById("hideAll").style.display = "block"; 
window.onload = function(){ document.getElementById("hideAll").style.display = "none"; }
document.getElementsByTagName('title')[0].innerText = "Otakustation - "+title;
document.getElementById('desc').innerHTML = description;
document.getElementById('AnimeTitle').innerHTML = "<strong>"+title+"</strong>";
document.getElementById('JName').innerText = alttitle;
document.getElementsByClassName('imgbanner')[0].src = banner;
document.getElementsByClassName('text temp')[0].innerHTML = "<strong>"+temp+"</strong>";
document.getElementById('release').innerHTML = "<strong>"+release+"</strong>";
document.getElementById('time').innerHTML = "<strong>"+time+"</strong>";
document.getElementById('episode').innerHTML = episode;
document.getElementById('episodem').innerHTML = episodem;
document.getElementById('animestatus').innerHTML = animestatus;
document.getElementById('day').innerHTML = day;
document.getElementById('daterelease1').innerHTML = daterelease1;
document.getElementById('daterelease2').innerHTML = daterelease2;
document.getElementById('studio1').innerHTML = studio1;
document.getElementById('studio2').innerHTML = studio2;
document.getElementById('sage').className = "s s"+age;
document.getElementById('sage').getElementsByTagName("button")[0].innerText = age;
document.getElementById('sage').getElementsByTagName("button")[0].className = "infob b"+age;
document.getElementById('sage').getElementsByTagName("button")[0].id = "infob b"+age;
document.getElementById('auto').getElementsByTagName("strong")[1].innerText = episode.split(" ")[0]+" Episódio(s)"
if (typeof nodubled === 'undefined' || nodubled === null) {
    document.getElementById('dubled').innerHTML = "Dublado";
} else {
    document.getElementById('dubled').innerHTML = "";
}
function openframe(){
    if(document.getElementById('playerselect').style.display==""){
        document.getElementById('playerselect').style.display="none"
        document.getElementsByClassName('Desc')[0].style.display=""
        document.location.hash = "top"
    } else {
        document.getElementById('playerselect').style.display=""
        document.getElementsByClassName('Desc')[0].style.display="none"
        document.location.hash = "playerselect"
    }
}
//function oframe(fsrc){
    //if(document.getElementById('frameplayer').getAttribute("src")==fsrc){}else{
        //document.getElementById('frameplayer').setAttribute("src", fsrc);
    //}
    //if(document.getElementById('frameplayer').style.display=="none"){
        //document.getElementById('frameplayer').style.display="block"
    //} else {
        //document.getElementById('frameplayer').style.display="none"
    //}
//}

var ep_value = Number(episode.split(" ")[0]) - 1
var i = 1

function construct(func, times) {
    if (ep_value != 0) {
        func();
    }
    times && --times && construct(func, times);
}

construct(function () {
    i = i + 1
    document.getElementById("episodes_play").innerHTML = document.getElementById("episodes_play").innerHTML+`<button class="playerep" onclick="selected_ep='${i}'" id="ep_${i}"><label class="playervtitle"><strong>Reproduzir</strong></label><label class="playervtext"><strong>Episódio ${i}</strong></label></button>`
}, ep_value);

var mega = true
var drive = true
var p1 = true
var p2 = true
var p3 = true

if (typeof mp === 'undefined' || mp === null) {
    document.getElementsByClassName('InitPlay')[0].getElementsByTagName("button")[0].setAttribute("onclick", "openframe()");
    mega = null
}

if (typeof dp === 'undefined' || dp === null) {
    document.getElementsByClassName('InitPlay')[0].getElementsByTagName("button")[0].setAttribute("onclick", "openframe()");
    drive = null
}

if (typeof crunchy === 'undefined' || crunchy === null) {
    document.getElementsByClassName('InitPlay')[0].getElementsByTagName("button")[0].setAttribute("onclick", "openframe()");
    p3 = null
}

if (typeof nativop === 'undefined' || nativop === null) {
    document.getElementsByClassName('InitPlay')[0].getElementsByTagName("button")[0].setAttribute("onclick", "openframe()");
    p2 = null
}

if (typeof mainepm === 'undefined' || mainepm === null) {
    document.getElementsByClassName('InitPlay')[0].getElementsByTagName("button")[0].setAttribute("onclick", "openframe()");
    p1 = null
}

setInterval(function() {
    if (sep_ != selected_ep) {
        document.getElementById("ep_"+sep_).className = "playerep"
        document.getElementById("ep_"+selected_ep).className = "playerep epselected"
        sep_ = selected_ep
    }
    var ep_k = false
    var m_k = false
    var mp_k = false
    var dp_k = false
    var p2_k = false
    if (mega != null) {
        for (var key in mp["ep"]) {
            var k = mp["ep"][key].ep
            if (k.split("=")[0] == selected_ep) {
                mp_k = "id="+(k.split("=")[1])
            }
        }
    }
    if (drive != null) {
        for (var key in dp["ep"]) {
            var k = dp["ep"][key].ep
            if (k.split("=")[0] == selected_ep) {
                dp_k = "id="+(k.split("=")[1])
            }
        }
    }
    if (p1 != null) {
        if (mainepm["allep"]) {
            m_k = true
        }
        for (var key in mainepm["ep"]) {
            if (key[0] == selected_ep) {
                ep_k = true
            }
        }
    }
    if (p2 != null) {
        for (var key in nativop["ep"]) {
            if (key[0] == selected_ep) {
                p2_k = true
            }
        }
    }
    if (drive != null & dp_k != false) {
        document.getElementById('auto').setAttribute("onclick", "window.open('"+dp.url+dp_k+"', 'watch', 'fullscreen').focus()");
    } else if (mega != null & mp_k != false) {
        document.getElementById('auto').setAttribute("onclick", "window.open('"+mp.url+mp_k+"', 'watch', 'fullscreen').focus()");
    } else if (p1 != null & (ep_k == true || m_k == true)) {
        var epurl = Number(selected_ep)
        if (epurl < 10) {epurl = "0"+epurl}
        document.getElementById('auto').setAttribute("onclick", "window.open('"+mainepm.url+epurl+"', 'watch', 'fullscreen').focus()");
    } else if (p2 != null & p2_k == true) {
        document.getElementById('auto').setAttribute("onclick", "window.open('"+nativop.url+"', 'watch', 'fullscreen').focus()");
    } else if (p3 != null) {
        document.getElementById('auto').setAttribute("onclick", "window.open('"+crunchy+"', 'watch', 'fullscreen').focus()");
    } else {
        document.getElementById('auto').setAttribute("onclick", "alert('Episódio não computado, tente novamente mais tarde!')");
    }
}, 10)