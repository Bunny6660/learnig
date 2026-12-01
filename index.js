/* 
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

let unit = []
const numBtn = document.getElementById("num-btn")
const inputEl = document.getElementById("input-el")
const lenEl = document.getElementById("len-el")
const volEl = document.getElementById("vol-el")
const massEl = document.getElementById("mass-el")

numBtn.addEventListener("click" , function() {
    unit = []
    unit.push(inputEl.value)
    
    let lenght =  `
     ${unit[0]} meters = ${unit[0] * 3.281} feet |${unit[0]} feet = ${(unit[0] / 3.281).toFixed(3) } meters
    ` 
    let volume =   `
     ${unit[0]} liters = ${unit[0] * 0.264} gallons |${unit[0]} gallons = ${(unit[0] / 0.264).toFixed(3) } liters
    `
    let mass =  `
     ${unit[0]} kilos = ${(unit[0] * 2.204).toFixed(3)} pounds |${unit[0]} pounds = ${(unit[0] / 2.204).toFixed(3) } kilos
    ` 
    lenEl.innerHTML =  lenght
    volEl.innerHTML = volume
    massEl.innerHTML = mass  
})