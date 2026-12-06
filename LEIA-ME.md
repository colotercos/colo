# Site do Colo · como ligar

Arquivos:
- `index.html` + `vivo.js`: a página (terço guiado, mural, "rezando agora", amigo de oração, conserto).
- `mural.json`: as intenções publicadas. Quem atualiza é a Íris, de hora em hora.
- `moderacao.md`: as regras que a Íris segue para cuidar de cada intenção.
- `config.js`: dados do Firebase e dos formulários do Tally.
- `regras-do-banco.json`: regras de segurança do banco (só contadores, nenhum dado pessoal).

## 1. Firebase (uns 5 minutos, grátis)
1. Entre em console.firebase.google.com com a sua conta Google e crie um projeto chamado **colo** (pode desligar o Google Analytics).
2. No menu, abra **Realtime Database > Criar banco de dados**. Escolha a localização dos Estados Unidos e o **modo bloqueado**.
3. Na aba **Regras**, apague o que estiver lá, cole o conteúdo de `regras-do-banco.json` e clique em **Publicar**.
4. Em **Configurações do projeto** (engrenagem) > **Seus apps**, clique em **</>**, dê o nome `colo-site` e registre. Me mande o bloco `firebaseConfig` que aparecer (não é senha).

## 2. GitHub (onde o site mora, grátis)
1. Crie uma conta em github.com e um repositório **público** chamado `colo`.
2. Conecte o GitHub ao Claude. É isso que deixa a Íris publicar as intenções sozinha.
3. No repositório: **Settings > Pages > Branch: main > Save**. O site fica em `seuusuario.github.io/colo`.

## 3. Depois de ligado, sem você precisar aprovar nada
- **De hora em hora** a Íris lê as intenções novas no Tally e segue o `moderacao.md`: publica as boas, descarta ofensas e pedidos impróprios, segura denúncias para decidir com você e manda alerta no seu celular se alguém pedir socorro.
- **Todo dia 1º** a Íris sorteia o Amigo de Oração e te entrega a lista pronta para enviar. Quando tiver adesão, passa a ser semanal.

## Limites do plano grátis do Firebase (Spark)
- Até 100 pessoas conectadas ao mesmo tempo. Passou disso, é hora de comemorar e trocar de plano.
