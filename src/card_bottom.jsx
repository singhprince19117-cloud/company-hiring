import "./card_bottom.css"

export default function Bottom({salary, location}) {
    return (
        <div className="bottom">
            <div>
                <h2>{salary}</h2>
                <h3 className="location">&nbsp;&nbsp;{location}</h3>
            </div>
            <div>
                <button>Apply Now</button>
            </div>
        </div>
    )
}