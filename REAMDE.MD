# 🛗 Projeto Elevador

Simulação visual e interativa de um elevador funcionando dentro de um prédio, desenvolvida com HTML, CSS e JavaScript puro.
O projeto cria dinamicamente os andares, o elevador e aplica a movimentação animada conforme os botões são acionados.

## 🚀 Funcionalidades

✨ Geração automática de andares e do térreo.
🛗 Movimentação suave do elevador, subindo ou descendo conforme o destino.
⏳ Controle de estado (evita comandos enquanto está em movimento).
🎛️ Interface interativa com botões para cada andar.
🔢 Mostrador digital indicando a ação atual (Subindo, Descendo, Térreo, 1º Andar etc).
🌳 Cenário decorado com árvores e rua com faixas geradas dinamicamente.

### 🧩 Estrutura do Projeto

/
├── index.html
├── css/
│   └── estilo.css
└── js/
    ├── predio.js
    └── rua.js

index.html
 Carrega o cenário, controles e scripts.

estilo.css
Define toda a parte visual: prédio, elevador, rua, árvores e área de controles.

predio.js
 Responsável por:
  Criar pavimentos dinamicamente
  Criar o elevador
  Controlar sua movimentação
  Validar estados e atualizar o mostrador

rua.js
Cria dinamicamente as faixas da rua com base no atributo faixas.

▶️ Como Executar o Projeto
 Não requer instalação de dependências.
 Baixe o projeto.
 Abra o arquivo index.html em qualquer navegador moderno.
 Use os botões T, 1, 2, 3... para mover o elevador.

🛠️ Como Funciona a Lógica do Elevador
 A posição é controlada via bottom em pixels.
 Cada andar possui a mesma altura → calculada por obterTamanhoElevador().

O movimento é feito com:
 ```javascript
 setInterval(() => {
  // soma ou subtrai 5px até chegar ao destino
 }, 30)
 ```

 Enquanto o elevador está com o atributo em-movimentacao, novos comandos são bloqueados.

🧪 Atributos importantes no HTML
Prédio
<div class="coluna" andares="6"></div>


O JS lê andares="6" para gerar 6 andares + térreo.

Rua
<div class="rua" faixas="15"></div>


Gera 15 faixas automaticamente.

Botões
<button comando="3">3</button>

O próprio atributo comando define o destino.

📈 Possíveis Melhorias Futuras
 Animação de portas abrindo/fechando
 Sons (ding, motor, campainha)
 Sistema de filas (chamadas sequenciais)
 Modo noturno ou temas alternativos
 Andares infinitos usando scroll interno

📄 Licença
 Projeto livre para estudos e melhorias.
 