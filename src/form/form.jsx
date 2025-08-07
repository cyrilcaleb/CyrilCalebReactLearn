import { useState } from "react"
import styles from "./form.module.css"

function Form() {
    const validateEmail = (e) => {
        
        if (e.target.value == "" || e.target.value  == " ") {
            document.querySelector("#validateEmailText").innerHTML = "please enter a valid email"
            document.querySelector("#validateEmailText").style.color = "red"
        }else if (e.target.value.includes(" ")) {
            document.querySelector("#validateEmailText").innerHTML = "please enter a valid email"
            document.querySelector("#validateEmailText").style.color = "red"
        }else if (e.target.value.includes("@gmail.com") ||
                    e.target.value.includes("@yahoo.com")) {
            document.querySelector("#validateEmailText").innerHTML = "your email is valid"
            document.querySelector("#validateEmailText").style.color = "green"
        }else{
            document.querySelector("#validateEmailText").innerHTML = "please enter a valid email"
            document.querySelector("#validateEmailText").style.color = "red"
        }
    }
    const lowerCaseAlphabet = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
    const upperCaseAlphabet = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]
    const numbers = [1,2,3,4,5,6,7,8,9,0]
    const symbol = ["!","@","#","$","%","^","&","*","(",")","_","-","=","+","`","~",":",";","|","}","{",">","[","]","<",".",",","/","?","'"]
    let proceed1 = false;
    let proceed2 = false;
    let proceed3 = false;
    let proceed4 = false;
    let proceed5 = false;
    const [lowerCaseCheck, setlowerCaseCheck] = useState()
    const [upperCaseCheck, setUpperCaseCheck] = useState()
    const [numbersCheck, setnumbersCheck] = useState()
    const [symbolCheck, setsymbolCheck] = useState()
    const [lengthCheck, setlengthCheck] = useState()

    
    const validatePassword = (e) => {
        for(let i = 0; i < lowerCaseAlphabet.length; i++){            
            if (e.target.value.includes(lowerCaseAlphabet[i])) {
                proceed1 = true
            }else if (!e.target.value.includes(lowerCaseAlphabet[i]) && proceed1){
                proceed1 = false
            }
        }
        for(let i = 0; i < upperCaseAlphabet.length; i++){
            if (e.target.value.includes(upperCaseAlphabet[i])) {
                proceed2 = true
            }else if (!e.target.value.includes(upperCaseAlphabet[i])){
                proceed2 = false
            }
        }
        for(let i = 0; i < numbers.length; i++){
            if (e.target.value.includes(numbers[i])) {
                proceed3 = true
            }else if (!e.target.value.includes(numbers[i])){
                proceed3 = false
            }
        }
        for(let i = 0; i < symbol.length; i++){
            if (e.target.value.includes(symbol[i])) {
                proceed4 = true
            }else if (!e.target.value.includes(symbol[i])){
                proceed4 = false
            }
        }
        proceed5 = e.target.value.length >= 8 ? true : false
        proceed1 ? setlowerCaseCheck("✅") : setlowerCaseCheck("❌")
        proceed2 ? setUpperCaseCheck("✅") : setUpperCaseCheck("❌")
        proceed3 ? setnumbersCheck("✅") : setnumbersCheck("❌")
        proceed4 ? setsymbolCheck("✅") : setsymbolCheck("❌")
        proceed5 ? setlengthCheck("✅") : setlengthCheck("❌")
    }
    return(<div className={styles.formDiv}>
        <p>cyril caleb <br />sign in</p>
        <label htmlFor={styles.formName}>Email<em className={styles.required}>*</em>:</label><br />
        <input type="email" onChange={(e) => validateEmail(e)} title="input your Email in this field" id={styles.formName} /><br />
        <p className={styles.validateEmailText} id="validateEmailText"></p>
        <br />
        <label htmlFor={styles.formName}>Password<em className={styles.required}>*</em>:</label><br />
        <input type="password" onChange={(e) => validatePassword(e)} title="input your Password in this field" id={styles.formEmail} /><br />
        <br />
        <div className={styles.passwordChecker} id="passwordChecker">
            <p> {lowerCaseCheck} lower case</p>
            <p> {upperCaseCheck} upper case</p>
            <p> {numbersCheck} numbers</p>
            <p> {symbolCheck} special character</p>
            <p> {lengthCheck} length</p>
        </div>
        <div className={styles.submitDiv}>
            <button type="button">sign in</button>
        </div>
    </div>)
}

export default Form