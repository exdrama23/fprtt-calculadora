# Calculadora

Atividade estática de calculadora com interface escura.

## O que faz

- Monta a expressão pelos botões ou pelo teclado.
- Operações disponíveis: `+`, `-`, `*` e `/`.
- `C` (ou **Esc**) limpa a expressão.
- Backspace (botão `<` ou tecla **Backspace**) apaga o último caractere.
- `=` (ou **Enter**) calcula o resultado.
- Exibe `Erro` para expressões inválidas.
- Inclui um link para o portfólio do autor no topo da página.

## Tecnologias

- HTML5
- CSS3 (com fonte digital local em `ds_digital/`)
- Bootstrap 5 via CDN
- JavaScript (DOM, eventos de teclado)

## Como abrir localmente

Abra `index.html` diretamente no navegador ou, na pasta do projeto:

```bash
npx serve .
```

É necessário acesso à internet para carregar o Bootstrap pelo CDN; a calculadora continua funcionando sem ele, apenas com o estilo local.
