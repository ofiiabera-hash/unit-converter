// let welcomeEL = document.getElementById("welcome-el")
// function greetuser(greeting,name,emoji){
//     welcomeEL.textContent = `${greeting}, ${name}, ${emoji}`
// }
// greetuser("howdy","ovi", "❤️‍🔥")

// function sentencesgenerator(desc,arr){
//     let basestring = `The ${arr.length} ${desc} are `
//     const lastindex = arr.length-1
//     for (let i=0; i<arr.length; i++){
//     if (i===lastindex){
//         basestring += arr[i]
//     }else {
//         basestring += arr[i] + ", "
//     }
//     }
//     return basestring
// }
// const sentences = sentencesgenerator( "highest mountains",["Mount Everest","k2","Tulu dimtu"])
// console.log(sentences)


// const containerEL = document.getElementById("container")
// const imgs = [
//     "images/messi.jpg",
//     "images/addis.jpg",
//     "images/poto.jpg"
// ]
// function imgss(){
//    let basestring = ""
//     for (let i=0; i<imgs.length; i++){
//          basestring += `<img class="team-img" src="${imgs[i]}">`
//     }
//     containerEL.innerHTML = basestring
// } 
// imgs()

// const totalprice = "420.69543783"
// const btnEL = document.getElementById("btn")
// btnEL.textContent = `Buy$ ${Number(totalprice).toFixed(2)}`
const meterTofeet = 3.281
const literTogallon = 0.264
const kilogramTopound = 2.204
const celsiusTokelvin = 273

const inputEL = document.getElementById("input")
const convertEL = document.getElementById("convert-btn")
const lengthEL = document.getElementById("length-result")
const volumeEL = document.getElementById("volume-result")
const massEL = document.getElementById("mass-result")
const tempEL = document.getElementById("temp-result")

convertEL.addEventListener("click",function(){
    lengthEL.textContent = `${inputEL.value} meters = 
    ${(inputEL.value * meterTofeet).toFixed(3)} feet | 
    ${inputEL.value}feet = ${(inputEL.value / meterTofeet).toFixed(3)} meters`
    volumeEL.textContent = `${inputEL.value} liters = 
    ${(inputEL.value * literTogallon).toFixed(3)} gallons | 
    ${inputEL.value}gallon = ${(inputEL.value / literTogallon).toFixed(3)} liters`
    massEL.textContent = `${inputEL.value} kilogram = 
    ${(inputEL.value * kilogramTopound).toFixed(3)} pound | 
    ${inputEL.value}pound = ${(inputEL.value / kilogramTopound).toFixed(3)} kilograms`
    tempEL.textContent = `${inputEL.value}celsuis = 
    ${inputEL.value*celsiusTokelvin}kelvin | 
    ${inputEL.value}kelvin = ${(inputEL.value/celsiusTokelvin).toFixed(3)}celsius`
})