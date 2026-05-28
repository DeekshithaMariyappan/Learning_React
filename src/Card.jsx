import profilePic from './assets/profile-pic.jpg'
function Card(){
    return(
        <div className="card">
            <img className="card-img" src={profilePic} alt="Deekshitha"></img>
            <h2 className="card-title">Deekshitha</h2>
            <p className="card-description">I'm a Computer science student</p>
        </div>
    );
}

export default Card;