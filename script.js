let expressao = '';
let resultadoMostrado = false;

const display = document.getElementById('display');
const botoes = document.querySelectorAll('.btns button');

const fundoNormal = 'linear-gradient(gray, black)';
const fundoPressionado = 'linear-gradient(gray, red)';

function atualizarDisplay() {
    display.textContent = expressao;
}

function pressed(valor) {
    const ehOperador = ['+', '-', '*', '/'].includes(valor);

    if (resultadoMostrado && !ehOperador) {
        expressao = '';
    }

    expressao += valor;
    resultadoMostrado = false;
    atualizarDisplay();
}

function clearAll() {
    expressao = '';
    resultadoMostrado = false;
    atualizarDisplay();
}

function backspace() {
    expressao = expressao.slice(0, -1);
    resultadoMostrado = false;
    atualizarDisplay();
}

function calculate() {
    if (expressao.trim() === '') return;

    try {
        if (!/^[0-9+\-*/.()\s]+$/.test(expressao)) {
            throw new Error('Expressão inválida');
        }

        const resultado = eval(expressao);

        if (typeof resultado !== 'number' || !Number.isFinite(resultado)) {
            throw new Error('Resultado inválido');
        }

        expressao = String(resultado);
        resultadoMostrado = true;
    } catch (erro) {
        expressao = '';
        resultadoMostrado = false;
        display.textContent = 'Erro';
        return;
    }

    atualizarDisplay();
}

function encontrarBotao(tecla) {
    const mapa = {
        'Enter': 'Equals',
        'Backspace': 'Backspace',
        'Escape': 'Clear',
        'Esc': 'Clear',
        '/': 'Divide',
        '*': 'Multiply',
        '-': 'Subtract',
        '+': 'Add',
        '.': 'Decimal'
    };

    const ariaLabel = mapa[tecla];

    if (ariaLabel) {
        return document.querySelector(
            `.btns button[aria-label="${ariaLabel}"]`
        );
    }

    if (/^[0-9]$/.test(tecla)) {
        const nomes = [
            'Zero', 'One', 'Two', 'Three', 'Four',
            'Five', 'Six', 'Seven', 'Eight', 'Nine'
        ];

        return document.querySelector(
            `.btns button[aria-label="${nomes[Number(tecla)]}"]`
        );
    }

    return null;
}

function destacarBotao(botao, destacar) {
    if (!botao) return;

    botao.style.backgroundImage = destacar
        ? fundoPressionado
        : fundoNormal;
}

botoes.forEach((botao) => {
    botao.addEventListener('pointerdown', () => {
        destacarBotao(botao, true);
    });
});

window.addEventListener('pointerup', () => {
    botoes.forEach((botao) => destacarBotao(botao, false));
});

window.addEventListener('pointercancel', () => {
    botoes.forEach((botao) => destacarBotao(botao, false));
});

const teclasPressionadas = new Set();

document.addEventListener('keydown', (evento) => {
    const tecla = evento.key;
    const alvo = evento.target;

    // Não interfere em links e campos de formulário: o Enter no link do
    // portfólio deve abrir o link, e não calcular.
    if (alvo instanceof Element && alvo.closest('a, input, textarea, select')) {
        return;
    }

    const botao = encontrarBotao(tecla);

    if (!botao) return;

    evento.preventDefault();
    destacarBotao(botao, true);

    if (teclasPressionadas.has(tecla)) return;

    teclasPressionadas.add(tecla);

    if (/^[0-9.+\-*/]$/.test(tecla)) {
        pressed(tecla);
    } else if (tecla === 'Backspace') {
        backspace();
    } else if (tecla === 'Enter') {
        calculate();
    } else if (tecla === 'Escape' || tecla === 'Esc') {
        clearAll();
    }
});

document.addEventListener('keyup', (evento) => {
    teclasPressionadas.delete(evento.key);

    destacarBotao(encontrarBotao(evento.key), false);
});

window.addEventListener('blur', () => {
    teclasPressionadas.clear();

    botoes.forEach((botao) => {
        destacarBotao(botao, false);
    });
});

document.head.insertAdjacentHTML('beforeend', `
    <style>
        .portfolio {
            display: block;
            width: fit-content;
            margin: 12px auto;
            font-size: 18px;
            font-weight: 600;
            text-decoration: none;

            background: linear-gradient(
                110deg,
                #ffffff 35%,
                #168bff 48%,
                #a8d8ff 52%,
                #ffffff 65%
            );

            background-size: 250% 100%;
            background-position: 100% 0;

            color: transparent;
            background-clip: text;
            -webkit-background-clip: text;

            animation: blueSweep 3s linear infinite;
            transition: transform 0.2s ease;
        }

        .portfolio:hover {
            transform: scale(1.05);
        }

        .portfolio:focus-visible {
            outline: 2px solid #168bff;
            outline-offset: 4px;
        }

        @keyframes blueSweep {
            from {
                background-position: 100% 0;
            }

            to {
                background-position: -150% 0;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .portfolio {
                animation: none;
                color: #168bff;
            }
        }
    </style>
`);

document.body.insertAdjacentHTML('afterbegin', `
    <a
        class="portfolio"
        href="https://interactive-portfolio-taupe-seven.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="JavaScript Desenvolvido por Alec. Click Para Acessar o Portfólio."
    >
        JavaScript Desenvolvido por Alec. Click Para Acessar o Portfólio.
    </a>
`);