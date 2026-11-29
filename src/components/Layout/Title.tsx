import MagicWand from '../MagicEffects/MagicWand'
import TitleText from './TitleText'
import {useWandSize} from '../../hooks/useWandSize'

type TitleProps = {
    title: string
}

const COLORS = ["#ff3d81", "#ffd60a", "#00e5ff", "#7Cff4d"]

const Title = ({title}: TitleProps) => {

    const wandSize = useWandSize()

    return(
        <div className='flex relative flex-row items-center justify-center gap-2 sm:gap-4 lg:gap-8 px-2 sm:px-6 lg:px-10 py-4 lg:py-10'>
            <MagicWand
                className="shrink-0 absolute -top-10 -left-10"
                angle={50}
                size={wandSize}
                flip
                colors={COLORS}
            />
            <span className='text-6xl font-manufacturing absolute -top-3 left-13 lg:left-20'>
                <TitleText text={title} />
            </span>
            <MagicWand
                className="shrink-0 absolute -top-10 -right-10"
                angle={50}
                size={wandSize}
                colors={COLORS}
            />
        </div>
    )
}

export default Title