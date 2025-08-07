
function ImgOnClick(){
    const imageUrl = "./src/assets/profilePicture.jpg"
    const style = {
        borderRadius: "50%",
        border: "3px solid rgb(98, 98, 231)",
        cursor: "pointer",
    }
    const handleClick = (e) => {
        if (e.target.style.borderRadius == "50%"){
            e.target.style.borderRadius = "5px"            
        }else{
            e.target.style.borderRadius = "50%"
        }
        console.log(`the radius have been changed to ${e.target.style.borderRadius}`);
    }
    return(<>
        <img title="change the radius" onClick={(e) => handleClick(e)} src={imageUrl} alt="profile picture" width="150px" height="150px" style={style}/>
    </>);
}

export default ImgOnClick