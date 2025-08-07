import ProfilePic from "./assets/profilePicture.jpg"
 
function Card(){
    return (
        <div className="card">
            <img className="cardImage" src={ProfilePic} alt="profile picture" />
            <h1 className="cardTitle">Cyril Caleb</h1>
            <p className="cardText">i am a front-end website developer and i also work with faitheroic generation</p>
        </div>
    )
}

export default Card