window.onload = function () {
  getNews();
}

const sectionContent = document.getElementById("sectionteste");

function createArticle(imgLocale, title, para) {
  const divArticle = document.createElement("div");

  divArticle.className = "article";

  const divArticleImg = createArticleImg(imgLocale);
  divArticle.append(divArticleImg);

  const divArticleText = createArticleText(title, para);
  divArticle.append(divArticleText);

  return divArticle;
}

function createArticleImg(imgLocale) {
  const divArticleImg = document.createElement("div");
  divArticleImg.className = "newsimg";
  const imgArticle = document.createElement("img");
  imgArticle.src = imgLocale;

  divArticleImg.append(imgArticle);

  return divArticleImg;
}

function createArticleText(title, para) {
  const divArticleText = document.createElement("div");
  divArticleText.className = "news";
  const h2Article = document.createElement("h2");
  h2Article.textContent = title;
  const pArticle = document.createElement("p");
  pArticle.textContent = para;

  divArticleText.append(h2Article);
  divArticleText.append(pArticle);

  return divArticleText;
}


function createDivErrorPage() {
  const errorContent = document.getElementById("errorContent");

  const divError = document.createElement("div");
  divError.className = 'errorGetLayot'

  const divMessage = document.createElement("div");
  divMessage.className = 'errorGetMessage'
  const h2Message = document.createElement("h2");
  h2Message.textContent = "Erro ao tentar buscar dados"
  const pMessage = document.createElement("p");
  pMessage.textContent = "Nosso sistema está em manutenção, estamos trabalhando para nosso sistema voltar o mais rápido possível";

  divMessage.append(h2Message);
  divMessage.append(pMessage);
  divError.append(divMessage);
  errorContent.append(divError);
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
      if(errorContent){
        errorContent.remove();
      }
      
      data.forEach(dado => {
        const article = createArticle(dado.imglocale, dado.title, dado.paragrafo);
        sectionContent.append(article);
      })

    }

  } catch (e) {
    createDivErrorPage();
    console.error(e.message);
  }

};