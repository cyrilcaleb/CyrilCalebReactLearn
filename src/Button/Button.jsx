import styles from "./Button.module.css"

function Button(){
    const changebg = () => {
        console.log("you have changed the background color");
    }
    const handleClick = (e) => {
        if (e.target.textContent == "click me 😎") {
            console.log(e)
            e.target.textContent = "you have clicked me 😭"
        }else if (e.target.textContent == "you have clicked me 😭") {
            console.log(e)
            e.target.textContent = "i said you have clicked me 😠 stop clicking"
        }else if (e.target.textContent.includes("i said you") && !e.target.textContent.includes("💢💢💢💢💢💢💢💢")){
            console.log(e)
            e.target.textContent += "💢"
        }else if (e.target.textContent.includes("💢💢💢💢💢💢💢💢") || e.target.textContent.includes("leave you alone")){
            e.target.textContent = "you don't listen so i will leave you alone"
        }
    }

    return(
        <button onClick={(e) => {
                            handleClick(e) 
                            changebg
                        }} className={styles.button}>click me 😎</button>
    )
}

export default Button