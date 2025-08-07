import styles from "./Students.module.css"

function Students(props){
    return(
        <div className={styles.studentsDiv}>
            <p className={styles.studentsTitle}>name: {props.name}</p>
            <p className={styles.studentsTitle}>age: {props.age}</p>
            <p className={styles.studentsTitle}>student: {props.isStudent ? "true" : "false"}</p>
        </div>
    )
}

 export default Students