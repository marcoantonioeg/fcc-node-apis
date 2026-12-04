const fs = require('fs')
const fsPromises = require("fs/promises") //promesas
//console.log(fs);
const data = fs.readFileSync("assets/poem.txt", {encoding: "utf-8"}); //si no paso nada me regresa el buffer, al pasar encoding me regrsa string
console.log("fs Syncrono: ",data)

//fs leer archivos asyncono
fs.readFile("assets/poem.txt", {encoding: 'utf-8'}, (err, data)=>{
   console.log("fs asyncrono: ", data)
})

//fs leer archivos promesa
async function main(){
   const data = await fsPromises.readFile("assets/poem.txt", {encoding: "utf-8"});
   console.log("fs promesa: ", data)
}
main();

//crear archivo y añadir contenido, syncrono
fs.writeFileSync("assets/output.txt", "Hola mundo");
//añadir conetniod a un arhivo creado sin sobreescrivbirlo
fs.appendFileSync("assets/output.txt", "\nSegunda linea")
//revisar si un archivo existe
const exists = fs.existsSync("assets/output.txt")
console.log(exists);