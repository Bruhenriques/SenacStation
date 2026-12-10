# Senacstation

Trabalho em duplas — React Native, Expo, TypeScript e React Native Paper.

## Executar
1. Extraia o ZIP e abra a pasta Senacstation no VS Code.
2. Instale Node.js compatível com Expo SDK 54 (20.19.4 ou superior).
3. No terminal execute `npm install` e `npx expo start`.
4. Pressione `w` para web ou leia o QR code no Expo Go compatível com SDK 54. Internet é necessária para a PokéAPI. Caso a versão do Expo Go não seja compatível, use web ou um cliente compatível.
5. Para verificar TypeScript: `npm run typecheck`.

## Como funciona
- App.tsx alterna entre seleção e jogo usando useState.
- SelectionPage consulta os três iniciais com fetch e useEffect.
- GamePage guarda o estado do jogo, executa um intervalo de 10 segundos e consulta a nova espécie quando ela muda. Os efeitos possuem limpeza.
- components: PokemonCard, StatBar, ActionButton reutilizáveis.
- services: consulta à PokéAPI; data: cadeias de evolução e tipos; styles: tema e estilos; types: interfaces; utils: regras puras do jogo.
- Fome aumenta com o tempo; os demais atributos diminuem. Todos são limitados a 0–100.
- Alimentar reduz fome em 30; brincar dá 25 felicidade e 10 XP; dormir recupera 40 energia; limpar recupera 40 higiene; treinar dá 50 XP e consome 15 energia. Algumas ações também alteram outros atributos.
- Cada 100 XP aumenta um nível, preservando excedente. Treinar e dormir alternadamente permite testar evoluções. Todos os iniciais evoluem no nível 16; Bulbasaur novamente no 32, os demais no 36.
- Mensagens de humor são calculadas a partir dos atributos; mensagens de ação informam níveis e evoluções.
- Não há backend, banco ou persistência: fechar/recarregar reinicia a aventura. O tempo é simulado enquanto a aplicação está ativa; o sistema pode suspender timers em segundo plano.
- Somente useState e useEffect são chamados pelo código do projeto. Bibliotecas podem usar seus próprios hooks internamente.

## Roteiro de apresentação
Integrante 1: explique API, seleção, componentes e tema. Integrante 2: explique estado, intervalo, ações, XP e evolução. Ambos devem revisar todo o código.

## Checklist manual
- Selecionar cada inicial e conferir nome, imagem, número, tipo, peso e altura.
- Esperar 10 segundos e conferir os quatro atributos.
- Testar cinco ações, limites 0–100 e bloqueio por energia insuficiente.
- Treinar duas vezes para subir de nível; dormir conforme necessário.
- Chegar aos níveis 16 e 32/36 e conferir nova espécie, imagem e mensagem.
- Simular falha de rede e testar nova tentativa.
- Testar reinício e layout no celular e web.

## Interface retrô
O componente Console simula um portátil: direcional navega, A confirma, B alterna o menu (na seleção, volta uma opção), START confirma a seleção ou abre a confirmação de reinício. Também é possível tocar diretamente nas ações. PixelScene usa artes oficiais coloridas obtidos da PokéAPI, com fallback. A lógica de atributos, experiência e evolução permanece igual. A interface não foi executada em Expo Go neste ambiente.

## Atualização Plus
A tela LCD tem rolagem interna e o menu fica acima dos atributos. Animações usam Animated e apenas useState/useEffect. O botão Ligar som toca uma trilha chiptune original local (não é a música oficial de Pokémon). Instale as dependências novamente com npm install.

## Revisão LCD e áudio
Abra a pasta que contém package.json no VS Code. No terminal Git Bash execute `npm install`, `npx expo install --fix` e `npx expo start --clear --web`. O LCD agora cresce com o conteúdo, sem rolagem interna; o menu permanece visível e o botão de música está dentro do LCD. Clique para iniciar o áudio (restrição de autoplay do navegador). B seleciona a opção anterior. A trilha é original.
