function elementRed(element) {
  element.style.color = 'rgba(243, 121, 121, 1)';
}

function elementsWhite() {
  const elementImg = document.getElementById("imgLabel");
  const elementTitle = document.getElementById("titleLabel");
  const elementParagrafo = document.getElementById("paragrafoLabel");

  elementImg.style.color = 'white';
  elementTitle.style.color = 'white';
  elementParagrafo.style.color = 'white';
}

function createDivSucess(texth2, textp){
  const form = document.getElementById("formlabels")

  const divSucess = document.createElement("div");
  const h2 = document.createElement("h2");
  h2.textContent = texth2;
  const p = document.createElement("p");
  p.textContent = textp;

  divSucess.append(h2);
  divSucess.append(p);
  divSucess.className = "sucess";
  divSucess.id = "sucess"

  form.append(divSucess);
}

function removeDivSucess(){
  const divSucess = document.getElementById("sucess");
  divSucess.remove();
}

function verificaDivSucess() {
  const divSucess = document.getElementById("sucess");
  if (divSucess) {
    return true;
  } else {
    return false;
  }
}

function createDivError(texth2, textp) {
  const form = document.getElementById("formlabels")

  const divError = document.createElement("div");
  const h2 = document.createElement("h2");
  h2.textContent = texth2;
  const p = document.createElement("p");
  p.textContent = textp;

  divError.append(h2);
  divError.append(p);
  divError.className = "error";
  divError.id = "error"

  form.append(divError);
}

function removeDivError() {
  const divError = document.getElementById("error");
  divError.remove();
}

function verificaDivError() {
  const divError = document.getElementById("error");
  if (divError) {
    return true;
  } else {
    return false;
  }
}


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


function cleanData() {
  const img = document.getElementById("img");
  const title = document.getElementById("title");
  const paragrafo = document.getElementById("paragrafo");

  img.value = "";
  title.value = "";
  paragrafo.value = "";

}

async function addData(event) {
  event.preventDefault();
  elementsWhite();

  if (verificaDivError()) {
    removeDivError();
  }

  if (verificaDivSucess()){
    removeDivSucess();
  }

  const bt = document.getElementById("send")
  bt.disabled = true;

  const imginput = document.getElementById("img").value;
  const titleinput = document.getElementById("title").value;
  const paragrafoinput = document.getElementById("paragrafo").value;
  const created_date = dateNow();

  if (imginput.trim().length == 0 || titleinput.trim().length == 0 || paragrafoinput.trim().length == 0) {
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
    paragrafo: paragrafoinput,
    created_at: created_date
  };

  try {
    console.log("Entrou aqui")
    const response = await fetch("http://localhost:8080/api/v1/new", {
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
      createDivSucess("Notícia adicionada", "Uma nova noticia foi inserida no sistema com sucesso")
    }

  } catch (e) {
    console.error(e.message);
  } finally {
    bt.disabled = false;
    cleanData();
  }

}