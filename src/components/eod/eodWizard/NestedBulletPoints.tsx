import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { FaPlus, FaTrash, FaChevronRight } from 'react-icons/fa'

export interface BulletPoint {
  id: string
  value: string
  children?: BulletPoint[]
}

interface NestedBulletPointsProps {
  bulletPoints: BulletPoint[]
  onChange: (points: BulletPoint[]) => void
  placeholder?: string
}

export const NestedBulletPoints: React.FC<NestedBulletPointsProps> = ({
  bulletPoints,
  onChange,
  placeholder = 'Enter item...',
}) => {
  const handleAddPoint = () => {
    const newPoint: BulletPoint = { id: uuidv4(), value: '', children: [] }
    onChange([...bulletPoints, newPoint])
  }

  const handleUpdatePoint = (id: string, value: string) => {
    const updatePoints = (points: BulletPoint[]): BulletPoint[] => {
      return points.map((point) => {
        if (point.id === id) {
          return { ...point, value }
        }
        return point
      })
    }
    onChange(updatePoints(bulletPoints))
  }

  const handleRemovePoint = (id: string) => {
    const removePoint = (points: BulletPoint[]): BulletPoint[] => {
      return points.filter((point) => point.id !== id).map((point) => ({
        ...point,
        children: point.children ? removePoint(point.children) : [],
      }))
    }
    onChange(removePoint(bulletPoints))
  }

  const handleAddChild = (parentId: string) => {
    const addChild = (points: BulletPoint[]): BulletPoint[] => {
      return points.map((point) => {
        if (point.id === parentId) {
          const newChild: BulletPoint = { id: uuidv4(), value: '', children: [] }
          return {
            ...point,
            children: [...(point.children || []), newChild],
          }
        }
        return point
      })
    }
    onChange(addChild(bulletPoints))
  }

  const handleUpdateChild = (parentId: string, childId: string, value: string) => {
    const updateChild = (points: BulletPoint[]): BulletPoint[] => {
      return points.map((point) => {
        if (point.id === parentId) {
          return {
            ...point,
            children: point.children?.map((child) =>
              child.id === childId ? { ...child, value } : child
            ),
          }
        }
        return point
      })
    }
    onChange(updateChild(bulletPoints))
  }

  const handleRemoveChild = (parentId: string, childId: string) => {
    const removeChild = (points: BulletPoint[]): BulletPoint[] => {
      return points.map((point) => {
        if (point.id === parentId) {
          return {
            ...point,
            children: point.children?.filter((child) => child.id !== childId),
          }
        }
        return point
      })
    }
    onChange(removeChild(bulletPoints))
  }

  const findParentId = (childId: string, points: BulletPoint[]): string | null => {
    for (const point of points) {
      if (point.children?.some((child) => child.id === childId)) {
        return point.id
      }
      if (point.children) {
        const found = findParentId(childId, point.children)
        if (found) return found
      }
    }
    return null
  }

  const renderBulletPoint = (
    point: BulletPoint,
    index: number,
    isChild: boolean = false,
    parentId?: string
  ) => {
    return (
      <div key={point.id} className={`${isChild ? 'ml-8 mt-2' : 'mt-3'}`}>
        <div className='flex items-start gap-2'>
          <div className='mt-3 flex-shrink-0'>
            {isChild ? (
              <FaChevronRight className='text-slate-400' size={12} />
            ) : (
              <span className='text-slate-600 font-semibold'>{index + 1}.</span>
            )}
          </div>
          <div className='flex-1'>
            <Input
              id={`bullet-${point.id}`}
              name={`bullet-${point.id}`}
              type='text'
              value={point.value}
              onChange={(e) => {
                if (isChild && parentId) {
                  handleUpdateChild(parentId, point.id, e.target.value)
                } else {
                  handleUpdatePoint(point.id, e.target.value)
                }
              }}
              placeholder={placeholder}
            />
          </div>
          <div className='mt-1 flex gap-1'>
            {!isChild && (
              <Button
                size='xs'
                variant='flat'
                onClick={() => handleAddChild(point.id)}
                className='p-1.5'
                title='Add sub-item'
              >
                <FaChevronRight size={12} />
              </Button>
            )}
            <Button
              size='xs'
              variant='flat'
              onClick={() =>
                isChild && parentId
                  ? handleRemoveChild(parentId, point.id)
                  : handleRemovePoint(point.id)
              }
              className='p-1.5 text-red-500 hover:text-red-700'
              title='Remove'
            >
              <FaTrash size={14} />
            </Button>
          </div>
        </div>
        {point.children && point.children.length > 0 && (
          <div className='ml-4 mt-2 space-y-2'>
            {point.children.map((child, childIndex) =>
              renderBulletPoint(child, childIndex, true, point.id)
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className='space-y-2'>
      <div className='space-y-2'>
        {bulletPoints.map((point, index) => renderBulletPoint(point, index))}
      </div>
      <Button
        size='sm'
        variant='flat'
        onClick={handleAddPoint}
        className='mt-4'
        icon='Plus'
      >
        Add Item
      </Button>
    </div>
  )
}

