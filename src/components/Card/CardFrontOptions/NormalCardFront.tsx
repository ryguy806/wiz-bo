type NormalCardFrontProps = {
    value: number
    pips: [number, number][]
    icon: string
    pipSize: "text-base" | "text-4xl" | "text-xl"
}

const NormalCardFront = ({ value, pips, icon, pipSize }: NormalCardFrontProps) => {
    return (
        <>
            <div className="absolute top-1 left-1.5 flex flex-col items-center font-bold leading-none">
                <span className="text-sm">{value}</span>
            </div>
            <div className="absolute inset-y-5 inset-x-5">
                {pips.map(([x, y], i) => (
                    <span
                        key={i}
                        role="img"
                        aria-label="icon"
                        className={`-z-5 absolute -translate-x-1/2 -translate-y-1/2 leading-none ${pipSize} ${value == 1 ? "rotate-20 pl-6" : "opacity-80"}`}
                        style={{ left: `${x}%`, top: `${y}%` }}
                    >
                        {icon}
                    </span>
                ))}
                <span role="contentinfo" aria-label={value.toString()} className="text-7xl flex justify-center pt-1 font-manufacturing text-black z-10">
                    {value}
                </span>
            </div>
        </>
    )
}

export default NormalCardFront