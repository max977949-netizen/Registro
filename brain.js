const input = document.getElementById("input");
const input2 = document.getElementById("input2");
const input3 = document.getElementById("input3");
const boton = document.getElementById("boton");
const texto = document.getElementById("texto");
const texto2 = document.getElementById("texto2");
boton.addEventListener("click", function() {
  let laQua = input.value;
  let leQue = parseInt(input2.value);
  let liQui = input3.value;
  if (laQua != "" && leQue != "" && liQui != "") {
    switch (liQui) {
      case "seguidor de lineas":
      case "Seguidor de lineas":  
        texto.textContent = "Hola " + laQua +  " te registraste con " + liQui;
        if (leQue <= 12) {
          texto2.textContent="Te hemos asignado el kit junior (arduino)";
          
        }
        else if(leQue >= 12 && leQue <= 18)
        {
          texto2.textContent="te hemos dado el kit amateur (raspery py)";
        }
        else {
          texto2.textContent="Te hemos dado el kit master (ESP 32)";
        }
        break;
      case "minisumo":
      case "MiniSumo":  
      case "Minisumo":  
        texto.textContent = "Hola " + laQua +  " te registraste con " + liQui;
        if (leQue <= 12) {
          texto2.textContent="Te hemos asignado el kit junior (arduino)";
          
        }
        else if(leQue >= 12 && leQue <= 18)
        {
          texto2.textContent="te hemos dado el kit amateur (raspery py)";
        }
        else {
          texto2.textContent="Te hemos dado el kit master (ESP 32)";
        }
        break;
      case "robofut":
      case "RoboFut":  
      case "Robofut":  
        texto.textContent = "Hola " + laQua +  " te registraste con " + liQui;
        if (leQue <= 12) {
          texto2.textContent="Te hemos asignado el kit junior (arduino)";
          
        }
        else if(leQue >= 12 && leQue <= 18)
        {
          texto2.textContent="te hemos dado el kit amateur (raspery py)";
        }
        else {
          texto2.textContent="Te hemos dado el kit master (ESP 32)";
        }
        break;  
      
      default:
        texto.textContent="Categoria no reconocida, escoge entre RoboFut y  MiniSumo";
        break;
    }
  }
});
