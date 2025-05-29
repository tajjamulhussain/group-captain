// components/ui/modal/Modal.tsx
import { useEffect, useState } from 'react'

// import { X } from 'lucide-react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  title?: string
}

export const Modal = ({ isOpen, onClose, children, title }: ModalProps) => {
  const [showModal, setShowModal] = useState(false)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setShowModal(true)
      setTimeout(() => setShowContent(true), 10) // Small delay for transition
    } else {
      setShowContent(false)
      const timer = setTimeout(() => setShowModal(false), 300) // Match transition duration
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  if (!showModal) return null

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-300 ${showContent ? 'bg-black/65 opacity-100' : 'bg-black/0 opacity-0'} `}
    >
      <div
        className={`relative w-3/4 rounded-lg bg-white p-6 shadow-lg transition-all duration-300 ${showContent ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'} `}
        onClick={(e) => e.stopPropagation()}
      >
        <div className='flex items-center justify-between pb-4'>
          <h2 className='text-xl font-bold'>{title}</h2>
          <button onClick={onClose} className='text-gray-500 transition-colors duration-200 hover:text-gray-700'>
            {/* <X size={24} /> */}
          </button>
        </div>
        <div className='max-h-[80vh] overflow-y-auto'>{children}</div>
      </div>
    </div>
  )
}
