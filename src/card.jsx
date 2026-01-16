import Top from "./card_top.jsx"
import Center from "./card_center.jsx"
import Bottom from "./card_bottom.jsx"

export default function Card(props) {
    return (
        <div className="card">
            <Top src={props.img}/>
            <Center company={props.company}
                    time={props.time}
                    post={props.post}
                    type={props.type}
                    position={props.position}/>
            <Bottom salary={props.salary}
                    location={props.location}/>
        </div>
    )
}