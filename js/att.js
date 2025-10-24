
window.onload = function () {
  getNews();
}

function elementsWhiteAtt() {
  const elementId = document.getElementById("idLabel");
  const elementImg = document.getElementById("imgLabel");
  const elementTitle = document.getElementById("titleLabel");
  const elementParagrafo = document.getElementById("paragrafoLabel");

  elementId.style.color = 'white';
  elementImg.style.color = 'white';
  elementTitle.style.color = 'white';
  elementParagrafo.style.color = 'white';
}

function cleanDataAtt() {
  const id = document.getElementById("id");
  const img = document.getElementById("img");
  const title = document.getElementById("title");
  const paragrafo = document.getElementById("paragrafo");

  id.value = "";
  img.value = "";
  title.value = "";
  paragrafo.value = "";

}

function dataComplete(idtable, imgtable, titletable, paragrafotable) {
  const id = document.getElementById("id");
  const img = document.getElementById("img");
  const title = document.getElementById("title");
  const paragrafo = document.getElementById("paragrafo");

  id.value = idtable;
  img.value = imgtable;
  title.value = titletable;
  paragrafo.value = paragrafotable;

}

async function attData(event) {
  event.preventDefault();
  elementsWhiteAtt();

  if (verificaDivError()) {
    removeDivError();
  }

  if (verificaDivSucess()) {
    removeDivSucess();
  }

  const bt = document.getElementById("send")
  bt.disabled = true;

  const idinput = document.getElementById("id").value;
  const imginput = document.getElementById("img").value;
  const titleinput = document.getElementById("title").value;
  const paragrafoinput = document.getElementById("paragrafo").value;

  if (imginput.trim().length == 0 || titleinput.trim().length == 0 || paragrafoinput.trim().length == 0) {
    if (idinput.trim().length == 0) {
      const element = document.getElementById("idLabel");
      elementRed(element);
    }

    if (imginput.trim().length == 0) {
      const element = document.getElementById("imgLabel");
      elementRed(element);
    }

    if (titleinput.trim().length == 0) {
      const element = document.getElementById("titleLabel");
      elementRed(element);
    }

    if (paragrafoinput.trim().length == 0) {
      const element = document.getElementById("paragrafoLabel");
      elementRed(element);
    }

    createDivError("Informações incompletas", "Por favor corrija as informações que estão em vermelho");
    bt.disabled = false;
    return;
  }


  const body = {
    imglocale: imginput,
    title: titleinput,
    paragrafo: paragrafoinput
  };

  try {
    const response = await fetch(`http://localhost:8080/api/v1/news/${idinput}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    if (!response.ok) {

      if (response.status === 404) {
        createDivError("ID Inválido", "Não existe informações com esse ID no banco");
        throw new Error(data.error);
      }

      if (response.status === 422) {
        createDivError("Informações inválidas", "Verifique se as informações são válidas");
        throw new Error(data.error);
      }

      throw new Error(data.error);
    } else {
      console.log("Noticia atualizada!");
      createDivSucess("Notícia atualizada", `A noticia ID ${idinput} foi atualizada com sucesso`);
    }



  } catch (e) {
    console.error(e.message);
  } finally {
    bt.disabled = false;
    cleanDataAtt();
    location.reload();
  }

}

function createRowTable(id, img, title, paragrafo, data) {
  const tablenews = document.getElementById("tablenews");

  const tr = document.createElement("tr");

  const tdid = document.createElement("td");
  tdid.className = "iddata";
  tdid.textContent = id;

  const tdcaminho = document.createElement("td");
  tdcaminho.className = "caminhodata";
  tdcaminho.textContent = img;

  const tdtitle = document.createElement("td");
  tdtitle.className = "titulodata";
  tdtitle.textContent = title;

  const tdparagrafo = document.createElement("td");
  tdparagrafo.className = "paragrafodata";
  tdparagrafo.textContent = paragrafo;

  const tddata = document.createElement("td");
  tddata.className = "tddata";
  tddata.textContent = data;

  tr.append(tdid);
  tr.append(tdcaminho);
  tr.append(tdtitle);
  tr.append(tdparagrafo);
  tr.append(tddata);

  tablenews.append(tr);

}

async function getNews() {
  const url = "http://localhost:8080/api/v1/news";

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        'Content-Type': 'application/json'
      }
    });

    const data = await response.json();

    if (!response.ok) {
      console.log(data.error);
      throw new Error(data.error);
    } else {
      const errorContent = document.getElementById("errorContent");
      if (errorContent) {
        errorContent.remove();
      }

      data.forEach(dado => {
        databr = new Date(dado.created_at);
        var dataHoraBR = databr.toLocaleString("pt-BR");
        var partes = dataHoraBR.split(",")
        dataHoraBR = partes[0];
        createRowTable(dado.id, dado.imglocale, dado.title, dado.paragrafo, dataHoraBR)
      })

    }

  } catch (e) {
    console.error(e.message);
  }

};

const tabela = document.getElementById('tablenews');

tabela.addEventListener('click', function (e) {

  const linha = e.target.closest('tr');

  if (!linha) return;

  const colunas = linha.querySelectorAll('td');
  const dados = Array.from(colunas).map(td => td.textContent.trim());

  if (typeof dados[0] === 'undefined' || typeof dados[1] === 'undefined' || typeof dados[2] === 'undefined' || typeof dados[3] === 'undefined'){
    return;
  }

  // dataComplete(dados[0], dados[1], dados[2], dados[3])

  const url = new URL('C:/Users/Automafour_WEB/Desktop/Projetos/TerceiroPasso/attedit.html', window.location.origin);
  url.searchParams.set('id', dados[0]);
  
  window.location.href = url.toString();

});