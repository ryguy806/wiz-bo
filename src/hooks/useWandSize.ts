import {useEffect, useState} from 'react'

export const useWandSize = () => {
    const getSize = () => {
        if (typeof window === 'undefined') return 200
        if (window.matchMedia('(min-width: 1024px)').matches) return 180
        if (window.matchMedia('(min-width: 640px)').matches) return 130
        return 100
    }

    const [size, setSize] = useState(getSize)

    useEffect(() => {
        const onResize = () => setSize(getSize())
        window.addEventListener('resize', onResize)
        return () => window.removeEventListener('resize', onResize)
    }, [])

    return size
}