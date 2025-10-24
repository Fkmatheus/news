function dateNow() {
  const agora = new Date();

  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');

  const hora = String(agora.getHours()).padStart(2, '0');
  const minuto = String(agora.getMinutes()).padStart(2, '0');
  const segundo = String(agora.getSeconds()).padStart(2, '0');
  const milissegundos = String(agora.getMilliseconds()).padStart(3, '0');

  return `${ano}-${mes}-${dia} ${hora}:${minuto}:${segundo}.${milissegundos}`;
}

function redData() {
  let elementosImg = document.querySelectorAll('.imgInput');
  let elementosTitle = document.querySelectorAll('.titleInput');
  let elementosParagrafo = document.querySelectorAll('.paragrafoInput');

  let imglabel = document.querySelectorAll('.imglabel');
  let titlelabel = document.querySelectorAll('.titlelabel');
  let paragrafolabel = document.querySelectorAll('.paragrafolabel');

  let erro = false;

  for (let i = 0; i < elementosImg.length; i++) {
    if (elementosImg[i].value.trim().length === 0) {
      imglabel[i].style.color = 'red';
      erro = true;
    }
    if (elementosTitle[i].value.trim().length === 0) {
      titlelabel[i].style.color = 'red';
      erro = true;
    }
    if (elementosParagrafo[i].value.trim().length === 0) {
      paragrafolabel[i].style.color = 'red';
      erro = true;
    }
  }

  return erro;
}

function cleanData() {
  let elementosImg = document.querySelectorAll('.imgInput');
  let elementosTitle = document.querySelectorAll('.titleInput');
  let elementosParagrafo = document.querySelectorAll('.paragrafoInput');

  let imglabel = document.querySelectorAll('.imglabel');
  let titlelabel = document.querySelectorAll('.titlelabel');
  let paragrafolabel = document.querySelectorAll('.paragrafolabel');

  for (let i = 0; i < elementosImg.length; i++) {

    imglabel[i].style.color = 'white';

    titlelabel[i].style.color = 'white';

    paragrafolabel[i].style.color = 'white';

  }
}

// function createDivError(texth2, textp, element) {

//   const form = document.getElementById("formlabels");

//   const divError = document.createElement("div");
//   const h2 = document.createElement("h2");
//   h2.textContent = texth2;
//   const p = document.createElement("p");
//   p.textContent = textp;

//   divError.append(h2);
//   divError.append(p);
//   divError.className = "error";
//   divError.id = "error"

//   form.append(divError);
// }

function addLayotNews() {
  const form = document.getElementById("formlabels");

  const formdivs = document.createElement("div");
  formdivs.className = "formdivs";
  formdivs.id = "formdivs";

  const divInputLabelImg = document.createElement("div");
  divInputLabelImg.className = "divInputLabel";
  const labelImg = document.createElement("label");
  labelImg.textContent = "Caminho da imagem: "
  labelImg.className = "imglabel";
  const inputImg = document.createElement("input");
  inputImg.className = "imgInput";
  inputImg.type = "text";

  divInputLabelImg.append(labelImg);
  divInputLabelImg.append(inputImg);

  const divInputLabelTitle = document.createElement("div");
  divInputLabelTitle.className = "divInputLabel";
  const labelTitle = document.createElement("label");
  labelTitle.textContent = "Titulo da noticia: ";
  labelTitle.className = "titlelabel";
  const inputTitle = document.createElement("input");
  inputTitle.className = "titleInput";
  inputTitle.type = "text";

  divInputLabelTitle.append(labelTitle);
  divInputLabelTitle.append(inputTitle);

  const divInputLabelParagrafo = document.createElement("div");
  divInputLabelParagrafo.className = "divInputLabel";
  const labelParagrafo = document.createElement("label");
  labelParagrafo.textContent = "Paragrafo da noticia: ";
  labelParagrafo.className = "paragrafolabel";
  const inputParagrafo = document.createElement("input");
  inputParagrafo.className = "paragrafoInput";
  inputParagrafo.type = "text";

  divInputLabelParagrafo.append(labelParagrafo);
  divInputLabelParagrafo.append(inputParagrafo);

  formdivs.append(divInputLabelImg);
  formdivs.append(divInputLabelTitle);
  formdivs.append(divInputLabelParagrafo);

  form.append(formdivs);

}

async function addAllData(event) {
  event.preventDefault();
  cleanData();

  const bt = document.getElementById("send")
  bt.disabled = true;

  let body = {
    "news": {
      "data": [

      ]
    }
  }

  let elementosImg = document.querySelectorAll('.imgInput');
  let elementosTitle = document.querySelectorAll('.titleInput');
  let elementosParagrafo = document.querySelectorAll('.paragrafoInput');

  erro = redData();
  
  if (erro){
    bt.disabled = false;
    return;
  }

  for (let i = 0; i < elementosImg.length; i++) {
    element = { imglocale: elementosImg[i].value, title: elementosTitle[i].value, paragrafo: elementosParagrafo[i].value, created_at: dateNow() }
    body.news.data.push(element);
  }

  console.log(body);

  try {
    const response = await fetch("http://localhost:8080/api/v1/news", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error)
    } else {
      console.log("Noticia enviada!")
    }

  } catch (e) {
    console.error(e.message);
  } finally {
    bt.disabled = false;
  }

}
