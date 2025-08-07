
function Food() {
    const food1 = "Mango"
    const food2 = "CasHeW"

    return(
        <>
            <p>list of the fruits you bought</p>
            <ol>
                <li>Apple</li>
                <li>{food1}</li>
                <li>{food2.toLowerCase()}</li>
            </ol>
        </>
    )
}

export default Food