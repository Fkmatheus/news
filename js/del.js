function elementsWhiteDel() {
  const elementId = document.getElementById("idLabel");
  elementId.style.color = 'white';
}

function cleanDataDel(){
  const id = document.getElementById("id");
  id.value = "";
}

async function delData(event) {
  event.preventDefault();
  elementsWhiteDel();

  if (verificaDivError()) {
    removeDivError();
  }

  if (verificaDivSucess()){
    removeDivSucess();
  }

  const bt = document.getElementById("send")
  bt.disabled = true;

  const idinput = document.getElementById("id").value;

  if (idinput.trim().length == 0) {
      const element = document.getElementById("imgLabel");
      createDivError("ID Inválido", "O ID não foi preenchido");
      bt.disabled = false;
      return;
    }

  try {
    const response = await fetch(`http://localhost:8080/api/v1/news/${idinput}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      },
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
      createDivSucess("Notícia deletada", `A noticia ID ${idinput} foi deletada com sucesso`);
    }



  } catch (e) {
    console.error(e.message);
  } finally {
    bt.disabled = false;
    cleanDataDel();
  }

}

