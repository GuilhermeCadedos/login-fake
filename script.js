const senha = document.getElementById("password");
const usuario = document.getElementById("usuario");
const form = document.getElementById("form-login");

function validarLogin() {
  const user = usuario.value.trim();
  const pass = senha.value.trim();

  if (user === "" || pass === "") {
    return "Por favor, preencha os campos de usuário e senha.";
  }

  if (user === "admin" && pass === "1234") {
    return "Login bem-sucedido!";
  }

  return "Usuário ou senha incorretos.";
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  console.log(senha.value);
  console.log(usuario.value);

  const resultado = validarLogin();
  console.log(resultado);
});
