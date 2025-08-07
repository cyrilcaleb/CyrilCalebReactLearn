import styles from "./list.module.css"

function List(props){
    const items = props.items
    const section = props.section


    items.sort((a, b) => a.price - b.price)

    const itemList = items.map( item =><>  
                                                    <li key={item.id} className={styles.listItems}>{item.name}: &nbsp; 
                                                    <b key={item.id} className={styles.prices}>${item.price}</b></li>
                                                    </>)

    return(<div className={styles.itemListDiv}>
                <h1 className={styles.heading}>{section}</h1>
                <ol>{itemList}</ol>
            </div>)
}

export default List