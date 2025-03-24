// import { useState } from 'react'
// import { motion } from 'framer-motion'
// import { ArrowDown } from 'lucide-react'

interface headingPropsType {
  heading: string
}
export const Heading = ({ heading }: headingPropsType) => {
  //   const [isOpen, setIsOpen] = useState(false)
  //   const toggleOpen = () => {
  //     setIsOpen((prev) => !prev)
  //   }
  return (
    <div className='flex justify-between bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
      <h3 className=''> {heading} </h3>
      {/* <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: isOpen ? 180 : 0 }}
        exit={{ rotate: 0 }}
        onClick={toggleOpen}
        className='cursor-pointer'
      >
        <ArrowDown />
      </motion.div> */}
    </div>
  )
}
