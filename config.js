// Configuração do site do Colo.
window.COLO = {
  // Cole aqui o objeto firebaseConfig do Firebase (Configurações do projeto > Seus apps > Web).
  // Ele guarda só o contador "Rezei por você" e quem está com o terço aberto agora.
  firebase: {
    apiKey: "AIzaSyB2dOWRqiqhwwn-egyswylw7wJ155jZUgE",
    authDomain: "colo-26163.firebaseapp.com",
    databaseURL: "https://colo-26163-default-rtdb.firebaseio.com",
    projectId: "colo-26163",
    appId: "1:389811509903:web:31c7fd38b4180f49ebeefa"
  },
  // Formulários do Tally
  intencao: "o9yeEb",                      // deixar intenção (o mural)
  amigo: "https://tally.so/r/kbyedZ",      // inscrição no Amigo de Oração
  loginGoogle: false,                       // liga o botão "Entrar com Google" quando o provedor estiver ativo
  avise: "https://tally.so/r/jeyoyQ"                                // "Avise-me quando a loja abrir" (liga quando o Jhonatan aprovar)
};
