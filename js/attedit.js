window.onload = function () {
    getNews();
    disableIdInput();
}

function elementsWhiteDel() {
  const elementId = document.getElementById("idLabel");
  elementId.style.color = 'white';
}

function cleanDataDel(){
  const id = document.getElementById("id");
  id.value = "";
}

function disableIdInput() {
    const id = document.getElementById("id");

    id.disabled = true;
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
            createDivSucess("Notícia atualizada", `A noticia ID ${idinput} foi atualizada com sucesso`);
            alert("A Notícia foi atualizada");
        }



    } catch (e) {
        console.error(e.message);
        alert("Erro ao tentar atualizar a noticia");
    } finally {
        bt.disabled = false;
        cleanDataAtt();
        window.location.href = 'att.html';
    }

}

async function getNews() {

    const params = new URLSearchParams(window.location.search);
    id = params.get("id") || '';

    const url = `http://localhost:8080/api/v1/${id}`;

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

            dataComplete(data.id, data.imglocale, data.title, data.paragrafo);
        }

    } catch (e) {
        createDivErrorPage();
        console.error(e.message);
    }

};

async function delData() {
    elementsWhiteDel();

    if (verificaDivError()) {
        removeDivError();
    }

    if (verificaDivSucess()) {
        removeDivSucess();
    }

    const bt = document.getElementById("send")
    bt.disabled = true;

    const idinput = document.getElementById("id").value;

    if (idinput.trim().length == 0) {
        createDivError("ID Inválido", "O ID não foi preenchido");
        bt.disabled = false;
        return;
    }

    const result = confirm("Tem certeza que deseja continuar?");

    if (!result) {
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
        window.location.href = 'att.html';
    }

}
