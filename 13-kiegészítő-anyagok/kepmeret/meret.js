const form = document.querySelector("form");
const eredmeny = document.querySelector("output");
const levezetes = document.querySelector("#levezetes");
const szam = new Intl.NumberFormat("hu-HU");

function frissit() {
  if (!form.checkValidity()) {
    eredmeny.textContent = "Hibás méret";
    levezetes.textContent = "Mindkét méret 1 és 100 000 közötti egész legyen.";
    return;
  }
  const [w, h, b] = Array.from(form.elements, elem => Number(elem.value));
  const bajt = w * h * b / 8;
  eredmeny.textContent = szam.format(bajt) + " bájt";
  levezetes.textContent = w + " × " + h + " × " + b + " bit / 8";
}

form.addEventListener("input", frissit);
form.addEventListener("submit", esemeny => esemeny.preventDefault());
frissit();
