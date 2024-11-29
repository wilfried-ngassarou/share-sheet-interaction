import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { ShareSvg } from "./components/share-svg"
import { CheckSvg } from "./components/check-svg"

function App() {
  const users = [
    {
      fullname: 'Wilfried Ngassarou',
      image: '/wilfried.webp',
    },
    {
      fullname: 'John Doe',
      image: '/john.webp',
    },
    {
      fullname: 'Honoré Laka',
      image: '/honore.webp',
    }
  ]
  
  const [state, setState] = useState<'idle' | 'selection' | 'sending' | 'sent'>('idle')
  
  const [activeIndex, setActiveIndex] = useState<null | number>(null)
  const [selectedUser, setSelectedUser] = useState<null | { fullname: string, image: string }>(null)


  const circumference = 18 * 2 * Math.PI ;

  return (
    <section className="w-full h-dvh flex items-center justify-center">
      <div className="bg-black w-14 h-14 relative overflow-hidden flex justify-center items-center rounded-2xl">
        <AnimatePresence mode="popLayout" initial={false}>
          {
            state == 'sending' || state == 'sent' ?
            (
              <motion.div
                key="selected-user-container"
                initial={{ y: 45 }}
                animate={{ y: 0, transition: { delay: .3 } }}
                exit={{ y: 45 }}
                transition={{ duration: .3, type: 'tween', ease: 'easeOut' }}
                className="w-11 h-11 p-1 text-white relative"
              >
                <svg className="absolute inset-0 h-11 w-11 rounded-full">
                  <motion.circle
                    cx={22}
                    cy={22}
                    r={18}
                    strokeWidth={4}
                    stroke="white"
                    style={{ strokeDasharray: `${circumference}px ${circumference}px`}}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ type: 'tween', duration: .9, ease: 'easeOut', delay: .6 }}
                    className="-rotate-90 origin-center"
                    onAnimationComplete={() => setState('sent')}
                  />
                </svg>
                <div className="h-full w-full relative rounded-full overflow-hidden bg-gray-700 flex items-center justify-center">
                  <img 
                    src={selectedUser?.image}
                    className="w-full h-full object-cover" 
                  />

                  {
                    state == 'sent' && (
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        onAnimationComplete={() => {
                          setTimeout(() => {
                            setState('idle')
                            setActiveIndex(null)
                            setSelectedUser(null)
                          }, 500);
                        }}
                        transition={{ delay: 0.2, duration: 0.2, type: 'tween', ease: 'easeOut' }} 
                        className="absolute rounded-full flex items-center justify-center -inset-0 backdrop-blur-[2px]"
                      >
                        <CheckSvg size={28} />
                      </motion.div>
                    )
                  }

                </div>
              </motion.div>
            )
            : 
            (
              <motion.div
                key="sent-button-container"
                initial={{ y: -48 }}
                className="w-full h-full flex items-center justify-center text-white cursor-pointer"
                animate={{ y: 0 }}
                exit={{ y: -48, transition: { delay: .3} }}
                onClick={() => setState('selection')}
                transition={{ duration: .3, type: 'tween', ease: 'easeOut' }}
              >
                <ShareSvg size={32} />
              </motion.div>
            )
          }
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {
          state == 'selection' && (
            <motion.section 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }}
              className="bg-gray-200 w-72 py-4 rounded-xl absolute"
            >
              {
                activeIndex != null && (
                  <motion.div
                    animate={{ y: activeIndex ? activeIndex * 64 : 0 }}
                    transition={{ duration: .3, type: 'spring', bounce: 0 }}
                    className="absolute -left-5 top-4 h-16 w-80 bg-white shadow-md rounded-2xl" 
                  />
                )
              }
              {
                users.map((item, index) => (
                  <div
                    key={index}
                    className="h-16 flex items-center relative" 
                  >
                    <div
                      onClick={() => {
                        setSelectedUser(item)
                        setState('sending')
                      }}
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseLeave={() => setActiveIndex(null)} 
                      className="h-full w-full mx-4 flex items-center cursor-default gap-2 duration-300 ease-in-out hover:-translate-x-6"
                    >
                      <div className="h-12 w-12 overflow-hidden rounded-full bg-gray-500">
                        <img 
                          src={item.image} 
                          className="w-full h-full object-cover"
                          alt="" 
                        />
                      </div>
                      <div>{item.fullname}</div>
                    </div>
                  </div>
                ))
              }
            </motion.section>
          )
        }
      </AnimatePresence>
    </section>
  )
}

export default App
