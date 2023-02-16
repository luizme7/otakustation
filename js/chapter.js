document.all[0].innerHTML = `
    <head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1.0,maximum-scale=1.0,user-scalable=no">
    <style type="text/css">

    body {
        background-color: #212529;
    }

    #file-to-upload {
        display: none;
    }

    #pdf-main-container {
        width: 100%;
        margin: 0 auto;
    }

    #pdf-loader {
        display: none;
        text-align: center;
        color: #999999;
        font-size: 13px;
        line-height: 100px;
        height: 100px;
    }

    #pdf-contents {
        display: none;
    }

    #pdf-meta {
        overflow: hidden;
        margin: 0 0 20px 0;
    }

    #page-count-container {
        float: right;
    }

    #pdf-current-page {
        display: inline;
    }

    #pdf-total-pages {
        display: inline;
    }

    #page {
        display: block;
        max-width: 80%;
        margin: 0 auto;
    }

    .pdf-page {
        border: 1px solid rgba(0,0,0,0.2);
        box-sizing: border-box;
        margin: 0 auto;
        width: auto;
        display: block;
        max-width: 100%;
        max-height: 100%;
    }

    #page-loader {
        height: 100px;
        line-height: 100px;
        text-align: center;
        display: none;
        color: #999999;
        font-size: 13px;
    }

    .top {
        width: 100%;
        height: 10vh;
    }

    .currentcap {
        margin: 0 auto;
        width: 80%;
        height: 100%;
        display: block;
    }

    .currentcap div {
        text-align: center;
        position: absolute;
    }

    .capbutton {
        display: block;
        height: 10vh;
        width: 33%;
    }

    .capname {
        display: block;
        height: 10vh;
        left: 0;
        right: 0;
        margin: 0 auto;
        width: 33%;
    }

    .chaptername {
        color: white;
        font-family: system-ui;
        font-size: large;
    }

    .capbutton.back {
        left: 0;
    }

    .capbutton.next {
        right: 0;
    }

    </style>
</head>

<body>
    <div class="top">
        <div class="currentcap">
            <div class="capbutton back">
                <label class="chaptername">Enen no Shoubotai CAP1</label>
            </div>
            <div class="capname">
                <label class="chaptername">Enen no Shoubotai CAP1</label>
            </div>
            <div class="capbutton next">
                <label class="chaptername">Enen no Shoubotai CAP1</label>
            </div>
        </div>
    </div>
    <div id="pdf-main-container">
        <div id="pdf-loader">loading</div>
        <div id="pdf-contents">
            <div id="pdf">
                <div id="page">
                    <img class="pdf-page" id="pdf-canvas1"></img>
                </div>
            </div>
            <div id="page-loader">loading</div>
        </div>
    </div>
</body>
`

function get(url){
    var xmlHttp = new XMLHttpRequest();
    xmlHttp.open( "GET", url, false ); 
    xmlHttp.send( null );
    return xmlHttp.responseText;
}

var server,
    server_count,
    server_page,
    server_src

function load(t){
    if (t == "S") {
        if(server_page < server_count) {
            server_page += 1
            var page = document.createElement('div');
            page.innerHTML = get(`https://chapter.luizyt.repl.co/?manga=${chapter}&chapter=${capitulo}&page=${server_page}`)
            server_src = page.children[0].src
            show()
        }
        if(server_page < server_count) {
            server_page += 1
            var page = document.createElement('div');
            page.innerHTML = get(`https://chapter.luizyt.repl.co/?manga=${chapter}&chapter=${capitulo}&page=${server_page}`)
            server_src = page.children[0].src
            show()
        }
    } else {
        var count = document.createElement('div');
        count.innerHTML = get(`https://chapter.luizyt.repl.co/?manga=${chapter}&chapter=${capitulo}&page=?`)
        server_count = count.children[0].innerText
        for (let index = 0; index <= 2; index++) {
            if(index > 0) {
                var page = document.createElement('div');
                page.innerHTML = get(`https://chapter.luizyt.repl.co/?manga=${chapter}&chapter=${capitulo}&page=${index}`)
                server_page = index
                server_src = page.children[0].src
                show()
            }
        }
    }
}

window.addEventListener("load", () => {
    load("L")
})

window.onscroll = function() {
    if (window.innerHeight + window.pageYOffset >= document.body.offsetHeight/1.25) {
        load("S")
    }
}

function show() {
    if (server_page > 1) {
        var last = document.getElementById("page");
        var clone = last.cloneNode(true);
        var c = document.getElementById("pdf").appendChild(clone);
        var pimg = c.getElementsByTagName("img")[0]
        pimg.id = "pdf-canvas"+Number(server_page +1);
        pimg.src = "http://www.otakustation.cf/image/loading.gif"
        pimg.style = "border: none; padding-top: 25vh; padding-bottom: 25vh; filter: invert(1);"
        var pimage = server_src
        fetch(server_src)
        .then(res => res.blob())
        .then(res => {
            pimage = URL.createObjectURL(res)
            pimg.style = ""
            pimg.src = pimage
        })
    } else {
        document.querySelector("#pdf-contents").style.display = 'block';
        var pimage = server_src
        fetch(server_src)
        .then(res => res.blob())
        .then(res => {
            pimage = URL.createObjectURL(res)
            document.getElementById("pdf-canvas1").src = pimage;
        })
    }
}

/*var _PDF_DOC,
    _CURRENT_PAGE,
    _TOTAL_PAGES,
    _PAGE_RENDERING_IN_PROGRESS = 0,
    _CANVAS = document.querySelector('#pdf-canvas1');

// initialize and load the PDF
async function showPDF(pdf_url) {
    document.querySelector("#pdf-loader").style.display = 'block';

    // get handle of pdf document
    try {
        _PDF_DOC = await pdfjsLib.getDocument({ url: pdf_url });
    }
    catch(error) {
        alert(error.message);
    }

    // total pages in pdf
    _TOTAL_PAGES = _PDF_DOC.numPages;
    
    // Hide the pdf loader and show pdf container
    document.querySelector("#pdf-loader").style.display = 'none';
    document.querySelector("#pdf-contents").style.display = 'block';
    document.querySelector("#pdf-total-pages").innerHTML = _TOTAL_PAGES;

    // show the first page
    showPage(1);
}

// load and render specific page of the PDF
async function showPage(page_no) {
    _PAGE_RENDERING_IN_PROGRESS = 1;
    _CURRENT_PAGE = page_no;

    // disable Previous & Next buttons while page is being loaded
    //document.querySelector("#pdf-next").disabled = true;
    //document.querySelector("#pdf-prev").disabled = true;

    // while page is being rendered hide the canvas and show a loading message
    document.querySelector("#page-loader").style.display = 'block';

    // update current page
    document.querySelector("#pdf-current-page").innerHTML = page_no;
    
    // get handle of page
    try {
        var page = await _PDF_DOC.getPage(page_no);
        _CANVAS = document.querySelector("#pdf-canvas"+_CURRENT_PAGE)
    }
    catch(error) {
        alert(error.message);
    }

    document.querySelector("#pdf-canvas"+_CURRENT_PAGE).style.display = 'none';

    // original width of the pdf page at scale 1
    var pdf_original_width = page.getViewport(1).width;
    
    // as the canvas is of a fixed width we need to adjust the scale of the viewport where page is rendered
    var scale_required = _CANVAS.width / pdf_original_width;

    // get viewport to render the page at required scale
    var viewport = page.getViewport(scale_required);

    // set canvas height same as viewport height
    _CANVAS.height = viewport.height;

    // setting page loader height for smooth experience
    document.querySelector("#page-loader").style.height =  _CANVAS.height + 'px';
    document.querySelector("#page-loader").style.lineHeight = _CANVAS.height + 'px';

    // page is rendered on <canvas> element
    var render_context = {
        canvasContext: _CANVAS.getContext('2d'),
        viewport: viewport
    };
        
    // render the page contents in the canvas
    try {
        await page.render(render_context);
    }
    catch(error) {
        console.log(error.message);
    }

    _PAGE_RENDERING_IN_PROGRESS = 0;

    // re-enable Previous & Next buttons
    //document.querySelector("#pdf-next").disabled = false;
    //document.querySelector("#pdf-prev").disabled = false;

    // show the canvas and hide the page loader
    document.querySelector("#pdf-canvas"+_CURRENT_PAGE).style.display = 'block';
    document.querySelector("#page-loader").style.display = 'none';
    
    if(_CURRENT_PAGE != _TOTAL_PAGES) {
        var last = document.getElementById("page");
        var clone = last.cloneNode(true)
        var c = document.getElementById("pdf").appendChild(clone);
        c.getElementsByTagName("canvas")[0].id = "pdf-canvas"+Number(_CURRENT_PAGE+1)
        showPage(_CURRENT_PAGE+1)
    }
}

showPDF(chapter);

// click on the "Previous" page button
//document.querySelector("#pdf-prev").addEventListener('click', function() {
    //if(_CURRENT_PAGE != 1)
    // showPage(--_CURRENT_PAGE);
//});

// click on the "Next" page button
//document.querySelector("#pdf-next").addEventListener('click', function() {
    //if(_CURRENT_PAGE != _TOTAL_PAGES)
        //showPage(++_CURRENT_PAGE);
//});*/