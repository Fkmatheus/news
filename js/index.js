function onSubmit(event) {
  event.preventDefault();

  const divemailesenha = document.getElementsByClassName("emaileSenha");
  const form = document.getElementById("form");
  const username = document.getElementById("usernameinputId").value;
  const password = form.elements["passwordinput"].value;

  const pusername = document.getElementById("labelemail");
  pusername.classList.remove("erro");

  const ppassword = document.getElementById("labelpassword");
  ppassword.classList.remove("error")

  if (document.getElementById("diverro")) {
    div = document.getElementById("diverro");
    div.remove();
    pusername.classList.remove("erro");
    ppassword.classList.remove("erro");
  }

  if (username.trim().length < 1) {
    pusername.classList.add("erro");

    let diverro = document.createElement("div");
    diverro.id = "diverro"

    let p = document.createElement("p");
    p.textContent = "O E-mail não pode estar vazio.";
    p.className = 'mensagemErro'

    diverro.append(p);

    divemailesenha[0].appendChild(diverro);

    return;
  }

  if (password.trim().length < 3) {
    ppassword.classList.add("erro");

    let diverro = document.createElement("div");
    diverro.id = "diverro";

    let p = document.createElement("p");
    p.textContent = "A senha deve ter mais do que 6 caracteres.";
    p.className = 'mensagemErro'

    diverro.append(p);

    divemailesenha[0].appendChild(diverro);

    return;
  }

  handleLogin(username, password);
};

async function handleLogin(login, password) {
  const url = "http://cblinfo.com.br:8000/login";

  const bt = document.getElementById("bt1")
  bt.disabled = true;
  bt.className = "btcarrega";

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username: login,
        password: password

      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.log(data.error)
      throw new Error(data.error);
    } else {
      console.log(data);
      window.location.href = "page_1.html";
    }
  } catch (e) {
    const pusername = document.getElementById("labelemail");
    const ppassword = document.getElementById("labelpassword");
    const divemailesenha = document.getElementsByClassName("emaileSenha");

    pusername.classList.add("erro");
    ppassword.classList.add("erro");

    let diverro = document.createElement("div");
    diverro.id = "diverro";

    let p = document.createElement("p");
    p.textContent = e;
    p.className = 'mensagemErro'

    diverro.append(p);

    divemailesenha[0].appendChild(diverro);
  } finally {
    bt.disabled = false;
    bt.className = "bt1";
  }
}