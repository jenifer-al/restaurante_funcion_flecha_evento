
const botonDieta = document.getElementById("dieta");

   const  dieta = (e) => {

          // 1. Capturamos los elementos del HTML
    let plato = document.getElementById("platos").value; 
    let checkVegano = document.getElementById("vegano");
    let checkLactosa = document.getElementById("intolerante_lactosa");
    let checkGluten = document.getElementById("intolerante_gluten");
    const CAJA_RESULTADO = document.getElementById("resultado");

    // 2. Creamos una variable para saber si el plato es apto
    let esApto = true;

    // 3. Evaluamos caso por caso (puedes añadir tantos como quieras)
    if (plato === "carne" && checkVegano.checked) {
        esApto = false;
    }
    
    if (plato === "pasta" && checkGluten.checked) {
        esApto = false;
    }
    
    if (plato === "risotto" && checkLactosa.checked) {
        esApto = false;
    }

    // 4. Mostramos el resultado final según lo que haya pasado arriba
    if (esApto === false) {
        CAJA_RESULTADO.innerText = "⚠️ Usted no puede comer este plato por sus restricciones.";
        CAJA_RESULTADO.style.color = "red"; // Un toque visual extra
    } else {
        CAJA_RESULTADO.innerText = "¡Perfecto, pedido correcto! En marcha.";
        CAJA_RESULTADO.style.color = "green";
    }  


     }


botonDieta.addEventListener("click",dieta);
