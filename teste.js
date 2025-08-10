const XLSX = require("xlsx");

// Carregar o arquivo Excel (coloque seu arquivo na mesma pasta)
const workbook = XLSX.readFile("dados.xlsx");

// Pega o nome da primeira aba (sheet)
const sheetName = workbook.SheetNames[0];

// Pega a aba
const worksheet = workbook.Sheets[sheetName];

// Converte a aba para JSON (array de objetos)
const data = XLSX.utils.sheet_to_json(worksheet);

console.log(data);

// Agora você pode manipular o array 'data', que tem cada linha como objeto
