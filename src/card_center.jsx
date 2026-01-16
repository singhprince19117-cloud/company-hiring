import "./card_center.css";

export default function Center({company, time, post, type, position}){
    return(
        <div className="center">
            <h3>{company} <span>{time}</span></h3>

            <h2>{post}</h2>

            <div style={{display:"flex"}}>
                <h5>{type}</h5> &nbsp;&nbsp;&nbsp;
                <h5>{position}</h5>
            </div>
        </div>
    )
}