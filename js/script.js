const questionsHTML =[
    {
        id:0,
        question: "¿Qué significa HTML?",
        op0: "HyperText Markup Language",
        op1: "HighText Machine Learning",
        op2: "Hyper Transfer Main Language",
        op3: "Home Tool Markup Language",
        correcta: "0"
    },
    {
        id:1,
        question: "¿Cuál es la etiqueta para insertar un enlace?",
        op0: "<a>",
        op1: "<link>",
        op2: "<href>",
        op3: "<url>",
        correcta: "0"
    },
    {
        id: 2,
        question: "¿Cuál es la etiqueta para insertar una imagen?",
        op0: "<img>",
        op1: "<image>",
        op2: "<pic>",
        op3: "<src>",
        correcta: "0"
    },
    {
        id: 3 ,
        question: "¿Qué atributo se usa para abrir un enlace en una nueva pestaña?",
        op0: 'target="_blank"',
        op1: 'href="_new"',
        op2: 'window="new"',
        op3: 'open="tab"',
        correcta: "2"
    },
    {
        id: 4,
        question: "¿Cuál es la etiqueta más grande de encabezado?",
        op0: "<h6>",
        op1: "<h1>",
        op2: "<head>",
        op3: "<header>",
        correcta: "2"
    }, {
        id: 5,
        question: "¿Qué atributo define el texto alternativo de una imagen?",
        op0: "title",
        op1: "alt",
        op2: "name",
        op3: "description",
        correcta: "0"
    },
    {
        id: 6,
        question: "¿Cuál de estas etiquetas sirve para crear una lista ordenada?",
        op0: "<ol>",
        op1: "<ul>",
        op2: "<li>",
        op3: "<dl>",
        correcta: "2"
    },
    {
        id: 7,
        question: "¿Qué etiqueta se utiliza para agrupar el contenido principal de la página?",
        op0: "<section>",
        op1: "<main>",
        op2: "<div>",
        op3: "<body>",
        correcta: "0"
    },
    {
        id: 8 ,
        question: "¿Qué elemento se usa para crear una tabla?",
        op0: "<table>",
        op1: "<tab>",
        op2: "<tb>",
        op3: "<grid>",
        correcta: "1"
    },
    {
        id: 9,
        question: "¿Cuál es la forma correcta de insertar un comentario en HTML?",
        op0: "// comentario",
        op1: "<!-- comentario -->",
        op2: "/* comentario */",
        op3: "# comentario",
        correcta: "2"
    },

]

const container = document.getElementById("juego");
const btnCorregir = document.getElementById("corregir");

// 1. Mostrar preguntas y opciones
questionsHTML.forEach((q) => {
  const questionDiv = document.createElement("div");
  questionDiv.classList.add("contenedor-pregunta");
  questionDiv.id = "pregunta-" + q.id;

  const h2 = document.createElement("h2");
  h2.textContent = `${q.id + 1}. ${q.question}`;
  questionDiv.appendChild(h2);

  for (let i = 0; i < 4; i++) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "pregunta" + q.id;
    input.value = i;

    label.appendChild(input);
    label.appendChild(document.createTextNode(q["op" + i]));

    questionDiv.appendChild(label);
  }

  container.appendChild(questionDiv);
});

// 2. Revisar respuestas al dar clic en "Corregir"
btnCorregir.addEventListener("click", () => {
  questionsHTML.forEach((q) => {
    const questionDiv = document.getElementById("pregunta-" + q.id);
    const inputs = questionDiv.querySelectorAll("input");
    const labels = questionDiv.querySelectorAll("label");

    // limpiar estilos previos
    labels.forEach(l => l.classList.remove("correcta", "incorrecta"));

    let marcada = null;
    inputs.forEach((input, i) => {
      if (input.checked) {
        marcada = input.value;
      }
    });

    if (marcada === q.correcta) {
      // marcar la opción correcta
      labels[q.correcta].classList.add("correcta");
    } else {
      // marcar lo que eligió en rojo
      if (marcada !== null) {
        labels[marcada].classList.add("incorrecta");
      }
      // mostrar la correcta en verde
      labels[q.correcta].classList.add("correcta");
    }
  });
});

btnCorregir.addEventListener("click", () => {
  let correctas = 0;
  let incorrectas = 0;

  questionsHTML.forEach((q) => {
    const questionDiv = document.getElementById("pregunta-" + q.id);
    const inputs = questionDiv.querySelectorAll("input");
    const labels = questionDiv.querySelectorAll("label");

    // limpiar estilos previos
    labels.forEach(l => l.classList.remove("correcta", "incorrecta"));

    let marcada = null;
    inputs.forEach((input) => {
      if (input.checked) {
        marcada = input.value;
      }
    });

    if (marcada === q.correcta) {
      labels[q.correcta].classList.add("correcta");
      correctas++;
    } else {
      if (marcada !== null) {
        labels[marcada].classList.add("incorrecta");
      }
      labels[q.correcta].classList.add("correcta");
      incorrectas++;
    }
  });

  // Mostrar resultado
  let resultado = document.querySelector(".resultado");
  if (!resultado) {
    resultado = document.createElement("h2");
    resultado.classList.add("resultado");
    container.appendChild(resultado);
  }
  resultado.textContent = `✔️ Correctas: ${correctas} | ❌ Incorrectas: ${incorrectas}`;
});