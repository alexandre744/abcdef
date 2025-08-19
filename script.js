const botaoMostraPalavras = document.querySelector('#botao-palavrachave');

botaoMostraPalavras.addEventListener('click', mostraPalavrasChave);

function mostraPalavrasChave() {
    const texto = document.querySelector('#entrada-de-texto').value;
    const campoResultado = document.querySelector('#resultado-palavrachave');
    
    if (!texto.trim()) {
        campoResultado.textContent = "Por favor, digite algum texto";
        return;
    }

    const palavrasChave = processaTexto(texto);
    campoResultado.textContent = palavrasChave.join(", ");
}

function processaTexto(texto) {
    let palavras = texto.toLowerCase().match(/\b[a-záàâãéèêíïóôõöúçñ]+\b/gi) || [];
    palavras = tiraPalavrasRuins(palavras);
    const frequencias = contaFrequencias(palavras);
    
    const ordenadas = Object.keys(frequencias).sort((a, b) => {
        return frequencias[b] - frequencias[a];
    });

    return ordenadas.slice(0, 10);
}

function contaFrequencias(palavras) {
    const frequencias = {};
    palavras.forEach(palavra => {
        frequencias[palavra] = (frequencias[palavra] || 0) + 1;
    });
    return frequencias;
}

function tiraPalavrasRuins(palavras) {
    const PALAVRAS_RUINS = new Set([
        "que", "para", "com", "não", "uma", "por", "mais", "dos", "como", "mas",
        // ... (lista completa de palavras ruins)
    ]);

    return palavras.filter(palavra => {
        // Verifica padrões sem sentido
        const padraoRepetitivo = /([a-z])\1{3,}/i.test(palavra); // 4+ repetições
        const padraoSequencial = /(abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz)/i.test(palavra);
        
        return (
            !PALAVRAS_RUINS.has(palavra) &&
            palavra.length > 2 &&
            !padraoRepetitivo &&
            !padraoSequencial &&
            ehPalavraValida(palavra)
        );
    });
}

function ehPalavraValida(palavra) {
    const letrasComuns = ['a','e','o','s','r','i','d','m','n','t','c','l','u',
                         'p','v','g','b','f','h','q','j','z','x','k','y','w'];
    
    let letrasIncomuns = 0;
    for (let letra of palavra) {
        if (!letrasComuns.includes(letra)) {
            letrasIncomuns++;
        }
    }
    
    return (letrasIncomuns / palavra.length) < 0.3;
}