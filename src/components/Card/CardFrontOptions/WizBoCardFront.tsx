import magicBubble from "../../../assets/images/magic-bubble.png"

const WizBoCardFront = () => {
    return (
        <span className="motion-safe:animate-spin">
            <img src={magicBubble} alt="Wiz-Bo" className="animate-pulse"/>
        </span>
    )
}

export default WizBoCardFront