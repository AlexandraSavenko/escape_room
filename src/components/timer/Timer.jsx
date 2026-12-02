import { useEffect, useState } from 'react'
import css from './Times.module.css'

export default function Timer({stopped}) {
    const [time, setTime] = useState(5 * 60)
    useEffect(() => {
      if(stopped) return;
        const interval = setInterval(() => {
            setTime((prevTimer) => {
                if(prevTimer <= 1){
                    clearInterval(interval)
                    return 0
                }
                return prevTimer - 1
            })
        }, 1000)
        return () => clearInterval(interval)
    }, [stopped])
    const minutes = Math.floor(time / 60)
    const seconds = time % 60
  return (
    <div className={css.timerbox}>
      <h2>
        {minutes} : {seconds.toString().padStart(2, 0)}
      </h2>
    </div>
  )
}
