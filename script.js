function enviar() {
  document.getElementById("resultado").style.display = "block";
  const andares = document.getElementById("andares").value;
  const tipo = document.getElementById("tipo").value;

  const produtos = document.getElementById("produtos").value.trim() || "";
  const equidistante = document.getElementById("equidistante").value;
  const alturaPredio = document.getElementById("alturaPredio").value;
  const instalColetiva = document.getElementById("intalColetiva").value;
  const larguraShaft = document.getElementById("larguraShaft").value;
  const alturaShaft = document.getElementById("alturaShaft").value;
  const diametroPrinc =
    document.getElementById("diametroPrinc").value.trim() || "";

  let info;
  if (tipo == "calefator") {
    info = calefator(
      andares,
      instalColetiva,
      produtos,
      equidistante,
      alturaShaft,
      larguraShaft,
      alturaPredio
    );
  } else {
    info = churrasqueira(
      andares,
      instalColetiva,
      produtos,
      equidistante,
      alturaShaft,
      larguraShaft,
      alturaPredio
    );
  }

  //variavel de controle para decidir se vai mostrar a informação ou nao
  let mostrarinfo =
    produtos.trim() !== "" &&
    equidistante.trim() !== "" &&
    alturaPredio.trim() !== "";
  console.log(info.quantCurvas);
  //texto do resultado
  const texto = `
     <div style="font-weight: bold; font-size: 24px; ">Instalação de ${tipo}</div><br>
    Quantidade de churrasqueiras: <span style="color: black;">${produtos}</span><br>
    ${
      mostrarinfo
        ? ` Quantidade de Curvas 45°: <span style="color: black;">${info.quantCurvas}</span><br>`
        : `Quantidade de Curvas 45°: <span style="color: black;">Falta de informação
  </span><br>`
    }
 

${
  tipo == "churrasqueira"
    ? equidistante.trim() !== "" && diametroPrinc.trim() !== ""
      ? `Tamanho do cano Y (altura x diâmetro): <span style="color: black;">${info.alturaCanoY}</span> x <span style="color: black;">${diametroPrinc}</span><br>`
      : `Tamanho do cano Y (altura x diâmetro): <span style="color: black;">Falta de informação</span><br>`
    : ""
}


${
  tipo == "churrasqueira"
    ? mostrarinfo
      ? ` Quantidade de canos Y: <span style="color: black;">${info.quantY}</span><br>
`
      : `Quantidade de canos Y: <span style="color: black;">Falta de informação</span> <br>`
    : ""
}


${
  mostrarinfo
    ? `Quantidade de canos de 1 metro: <span style="color: black;">${info.quantCanos}</span><br>`
    : `Quantidade de canos de 1 metro: <span style="color: black;">Falta de informação</span><br>`
}

Material do cano: <span style="color: black;">${info.material}</span><br>


${
  mostrarinfo
    ? `Quantidade de abraçadeiras de ${diametroPrinc}: <span style="color: black;">${info.quantAbracadeira}</span> <br>`
    : `Quantidade de abraçadeiras: <span style="color: black;">Falta de informação</span> <br>`
}


 ${
   alturaShaft.trim() !== "" && larguraShaft.trim() !== ""
     ? `Medida de mureta/coifa sugerida: <span style="color: black;">${
         Number(larguraShaft) + 280
       } x ${Number(alturaShaft) + 280}</span><br>`
     : `Medida de mureta/coifa sugerida: <span style="color: black;">Falta de informação</span><br>`
 }
  `;

  document.getElementById("resultado").innerHTML = texto; // manda imprimir o texto
  console.log({
    produtos,
    equidistante,
    alturaPredio,
  });
}
//--------------------------------------------------------------------------------
function calefator(
  andares,
  instalColetiva,
  produtos,
  equidistante,
  alturaShaft,
  larguraShaft,
  alturaPredio
) {
  let material = "INOX 430";
  let quantCanos = "";
  let alturaTotalCanos;
  let quantAbracadeira = "";
  let quantCurvas;
  alturaPredio = alturaPredio * 1000;

  quantCurvas = produtos * 2;
  quantCanos = (alturaPredio * 1000 - 1700) / (1000 - 38);
  console.log("entrou na função");
  //determina a quantidade de curvas

  return {
    quantCurvas: quantCurvas,
    quantCanos: Math.floor(quantCanos), //arredondamento
    alturaTotalCanos: alturaTotalCanos,
    material: material,
    quantAbracadeira: quantAbracadeira,
  };
}
//--------------------------------------------------------------------------------
function churrasqueira(
  andares,
  instalColetiva,
  produtos,
  equidistante,
  alturaShaft,
  larguraShaft,
  alturaPredio
) {
  let material = "galvanizado";
  let alturaCanoY = "";
  let quantY = "";
  let quantCanos = "";
  let alturaTotalCanos;
  let quantAbracadeira = "";
  alturaPredio = alturaPredio * 1000;
  console.log("entrou na função churras");

  //determina a quantidade de curvas
  if (instalColetiva == "true") {
    quantCurvas = produtos; //quantidade de curvas 45 graus
    quantY = produtos; //quantidade de canos Y

    alturaCanoY = equidistante - 1885; // Altura cano Y
    alturaTotalCanos = 1924 * produtos + (alturaCanoY - 38) * produtos; // parte do predio da cobertura (onde não vai produto)
    quantCanos = produtos * 2 + (alturaPredio - alturaTotalCanos - 1000) / 1000; //quantiade de canos com 1m
    quantAbracadeira = Math.ceil(alturaTotalCanos / 3000);
  } else {
    quantCurvas = produtos * 2;
    quantCanos = (alturaPredio * 1000 - 1700) / (1000 - 38);
  }
  return {
    alturaCanoY: alturaCanoY,
    quantCurvas: quantCurvas,
    quantY: quantY,
    quantCanos: Math.floor(quantCanos), //arredondamento
    alturaTotalCanos: alturaTotalCanos,
    material: material,
    quantAbracadeira: quantAbracadeira,
  };
}
