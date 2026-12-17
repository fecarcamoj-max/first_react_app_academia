import { useEffect, useState } from "react"


function Timer() {

    const [seconds, setSeconds] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
        setSeconds(prev => prev + 1) // 0, 0 +1 = 1, 1+1 = 2, 2+1 = 3... , n = n+1
        }, 1000) // milisegundos
        
        return () => clearInterval(interval)
    }, [])
    
    return <p>{seconds}</p>
}

export default Timer;