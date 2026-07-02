// 1. SELECCIONAR ELEMENTO
const pantalla = document.getElementById("pantalla");
const botones = document.querySelectorAll(".btn");
// 2. VARIABLE DE ESTADO
let expresion = ""; // Guardar lo que se va a calcular ('2+3')
let resultadoMostrado = false;
// 3. ACTUALIZAR PANTALLA
function actualizarPantalla() {
  pantalla.value = expresion || "0";
}
// 4. AGREGAR CARÁCTER
function agregarCaracter(caracter) {
  // Si se mostro el resultado y se presiona un número, empieza nueva expresión
  if (resultadoMostrado && !isNaN(caracter)) {
    expresion = caracter;
    resultadoMostrado = false;
  } else {
    if (resultadoMostrado) resultadoMostrado = false; // Fix para poder encadenar operaciones de forma correcta
    expresion += caracter;
  }
  actualizarPantalla();
}
// 5. LIMPIAR TODO
function limpiar() {
  expresion = "";
  resultadoMostrado = false;
  actualizarPantalla();
}

// 6. CALCULAR EL RESULTADO
function calcular() {
  try {
    let operacion = expresion;
    const resultado = eval(operacion);
    if (isNaN(resultado) || !isFinite(resultado)) {
      throw new Error("Operación inválida");
    }
    expresion = resultado.toString();
    resultadoMostrado = true;
    actualizarPantalla();
  } catch (error) {
    pantalla.value = "Error";
    setTimeout(() => {
      limpiar();
    }, 1000);
  }
}

// 7. ASIGNAR EVENTOS A LOS BOTONES
botones.forEach((boton) => {
  boton.addEventListener("click", () => {
    const texto = boton.textContent;
    if (
      boton.classList.contains("numero") ||
      boton.classList.contains("punto")
    ) {
      agregarCaracter(texto);
    } else if (boton.classList.contains("limpiar")) {
      limpiar();
    } else if (boton.classList.contains("igual")) {
      calcular();
    } else if (boton.classList.contains("operacion")) {
      agregarCaracter(texto);
    }
  });
});

// 8.
