import styles from './userGreeting.module.css'

function UserGreeting(props){
    if (props.isLoggedIn) {
        return (
            <p className={styles.welcMssg}>
                welcome {props.username}, to cyril caleb platform
            </p>
        )
    } else {
        return (
            <p className={styles.loginPrompt}>
                you are not currently loged in
            </p>
        )
    }
}

export default UserGreeting