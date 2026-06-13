const figura = document.getElementById("figura");
const inputs = document.getElementById("inputs");
const resultado = document.getElementById("resultado");
const figuraVisual = document.getElementById("figuraVisual");

figura.addEventListener("change", generarFormulario);

generarFormulario();

function input(id, texto){

    return `
        <input
        type="number"
        id="${id}"
        placeholder="${texto}"
        min="0"
        step="any"
        required>
    `;
}

function valor(id){
    return parseFloat(document.getElementById(id).value) || 0;
}

function generarFormulario(){

    const tipo = figura.value;

    let html = "";

    switch(tipo){

        case "cuadrado":
            html = input("lado","Lado (cm)");
        break;

        case "rectangulo":
            html =
            input("base","Base (cm)") +
            input("altura","Altura (cm)");
        break;

        case "circulo":
            html = input("radio","Radio (cm)");
        break;

        case "triangulo":
            html =
            input("base","Base (cm)") +
            input("altura","Altura (cm)") +
            input("lado1","Lado 1 (cm)") +
            input("lado2","Lado 2 (cm)");
        break;

        case "trapecio":
            html =
            input("baseMayor","Base mayor (cm)") +
            input("baseMenor","Base menor (cm)") +
            input("altura","Altura (cm)") +
            input("lado1","Lado lateral 1 (cm)") +
            input("lado2","Lado lateral 2 (cm)");
        break;

        case "cubo":
            html = input("lado","Lado (cm)");
        break;

        case "esfera":
            html = input("radio","Radio (cm)");
        break;

        case "cono":
            html =
            input("radio","Radio (cm)") +
            input("altura","Altura (cm)") +
            input("generatriz","Generatriz (cm)");
        break;

        case "piramide":
            html =
            input("ladoBase","Lado de la base (cm)") +
            input("altura","Altura (cm)");
        break;
    }

    inputs.innerHTML = html;

    dibujarFigura(tipo);

    resultado.innerHTML = "";
}

function dibujarFigura(tipo){

    let svg = "";

    switch(tipo){

        case "cuadrado":
            svg = `
            <svg viewBox="0 0 200 200">
                <rect x="40" y="40" width="120" height="120"/>
            </svg>`;
        break;

        case "rectangulo":
            svg = `
            <svg viewBox="0 0 200 200">
                <rect x="25" y="60" width="150" height="80"/>
            </svg>`;
        break;

        case "circulo":
            svg = `
            <svg viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="70"/>
            </svg>`;
        break;

        case "triangulo":
            svg = `
            <svg viewBox="0 0 200 200">
                <polygon points="100,25 30,170 170,170"/>
            </svg>`;
        break;

        case "trapecio":
            svg = `
            <svg viewBox="0 0 200 200">
                <polygon points="60,40 140,40 180,160 20,160"/>
            </svg>`;
        break;

        case "cubo":
            svg = `
            <svg viewBox="0 0 200 200">
                <rect x="40" y="60" width="80" height="80"/>
                <rect x="80" y="30" width="80" height="80"/>
                <line x1="40" y1="60" x2="80" y2="30"/>
                <line x1="120" y1="60" x2="160" y2="30"/>
                <line x1="120" y1="140" x2="160" y2="110"/>
                <line x1="40" y1="140" x2="80" y2="110"/>
            </svg>`;
        break;

        case "esfera":
            svg = `
            <svg viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="70"/>
                <ellipse cx="100" cy="100" rx="70" ry="25" fill="none"/>
                <line x1="100" y1="30" x2="100" y2="170"/>
            </svg>`;
        break;

        case "cono":
            svg = `
            <svg viewBox="0 0 200 200">
                <polygon points="100,20 40,160 160,160"/>
                <ellipse cx="100" cy="160" rx="60" ry="12"/>
            </svg>`;
        break;

        case "piramide":
            svg = `
            <svg viewBox="0 0 200 200">
                <polygon points="100,20 40,150 160,150"/>
                <line x1="100" y1="20" x2="100" y2="180"/>
                <line x1="40" y1="150" x2="100" y2="180"/>
                <line x1="160" y1="150" x2="100" y2="180"/>
            </svg>`;
        break;
    }

    figuraVisual.innerHTML = svg;
}

function calcular(){

    const tipo = figura.value;

    let html = "";

    switch(tipo){

        case "cuadrado":{

            let l = valor("lado");

            html = `
            <div class="card">
                <h2>Cuadrado</h2>
                <div class="resultado-item">Área: ${(l*l).toFixed(2)} cm²</div>
                <div class="resultado-item">Perímetro: ${(4*l).toFixed(2)} cm</div>
            </div>`;
        }
        break;

        case "rectangulo":{

            let b = valor("base");
            let h = valor("altura");

            html = `
            <div class="card">
                <h2>Rectángulo</h2>
                <div class="resultado-item">Área: ${(b*h).toFixed(2)} cm²</div>
                <div class="resultado-item">Perímetro: ${(2*(b+h)).toFixed(2)} cm</div>
            </div>`;
        }
        break;

        case "circulo":{

            let r = valor("radio");

            html = `
            <div class="card">
                <h2>Círculo</h2>
                <div class="resultado-item">Área: ${(Math.PI*r*r).toFixed(2)} cm²</div>
                <div class="resultado-item">Circunferencia: ${(2*Math.PI*r).toFixed(2)} cm</div>
            </div>`;
        }
        break;

        case "triangulo":{

            let b = valor("base");
            let h = valor("altura");
            let l1 = valor("lado1");
            let l2 = valor("lado2");

            html = `
            <div class="card">
                <h2>Triángulo</h2>
                <div class="resultado-item">Área: ${((b*h)/2).toFixed(2)} cm²</div>
                <div class="resultado-item">Perímetro: ${(b+l1+l2).toFixed(2)} cm</div>
            </div>`;
        }
        break;

        case "trapecio":{

            let B = valor("baseMayor");
            let b = valor("baseMenor");
            let h = valor("altura");
            let l1 = valor("lado1");
            let l2 = valor("lado2");

            html = `
            <div class="card">
                <h2>Trapecio</h2>
                <div class="resultado-item">Área: ${(((B+b)*h)/2).toFixed(2)} cm²</div>
                <div class="resultado-item">Perímetro: ${(B+b+l1+l2).toFixed(2)} cm</div>
            </div>`;
        }
        break;

        case "cubo":{

            let l = valor("lado");

            html = `
            <div class="card">
                <h2>Cubo</h2>
                <div class="resultado-item">Volumen: ${(l**3).toFixed(2)} cm³</div>
                <div class="resultado-item">Área superficial: ${(6*l*l).toFixed(2)} cm²</div>
            </div>`;
        }
        break;

        case "esfera":{

            let r = valor("radio");

            html = `
            <div class="card">
                <h2>Esfera</h2>
                <div class="resultado-item">Volumen: ${((4/3)*Math.PI*r**3).toFixed(2)} cm³</div>
                <div class="resultado-item">Área superficial: ${(4*Math.PI*r*r).toFixed(2)} cm²</div>
            </div>`;
        }
        break;

        case "cono":{

            let r = valor("radio");
            let h = valor("altura");
            let g = valor("generatriz");

            html = `
            <div class="card">
                <h2>Cono</h2>
                <div class="resultado-item">Volumen: ${((Math.PI*r*r*h)/3).toFixed(2)} cm³</div>
                <div class="resultado-item">Área superficial: ${(Math.PI*r*(r+g)).toFixed(2)} cm²</div>
            </div>`;
        }
        break;

        case "piramide":{

            let lado = valor("ladoBase");
            let h = valor("altura");

            html = `
            <div class="card">
                <h2>Pirámide Cuadrangular</h2>
                <div class="resultado-item">Volumen: ${((lado*lado*h)/3).toFixed(2)} cm³</div>
                <div class="resultado-item">Área de la base: ${(lado*lado).toFixed(2)} cm²</div>
            </div>`;
        }
        break;
    }

    resultado.innerHTML = html;
}