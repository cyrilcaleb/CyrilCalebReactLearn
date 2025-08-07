import styles from "./components.module.css"
import React, {useState} from "react"

function Components(){
    const [name, setName] = useState("Guest")
    const [age, setAge] = useState(0)
    const [isEmployed, setisEmployed] = useState(false);

    const updateName = () => setName("Cyril Caleb");
    const increaseAge = () => setAge(age + 1);
    const toggleEmploymentStatus = () => setisEmployed(!isEmployed);

    const [value, setValue] = useState(0);

    const increaseValue = () => setValue(value + 1);
    const resetValue = () => setValue(0);
    const reduceValue = () => setValue(value - 1);

    return(<>
        <div className={styles.funcDiv}>
            <p className={styles.pValue}>{value}</p>
            <button className={styles.button} onClick={increaseValue}>increase</button>
            <button className={styles.button} onClick={resetValue}>reset</button>
            <button className={styles.button} onClick={reduceValue}>reduce</button>
        </div>
        
        <p>Name: {name}</p>
        <button onClick={updateName}>set name</button>

        <p>Age: {age}</p>
        <button onClick={increaseAge}>increase age</button>

        <p>is employed: {isEmployed ? "yes you are employed" : "no you are not employed"}</p>
        <button onClick={toggleEmploymentStatus}>toggle status</button>

    </>)
}

export default Components