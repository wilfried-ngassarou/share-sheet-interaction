import { Dispatch, SetStateAction } from "react"

interface Props {
  user: {
    fullname: string,
    image: string
  },
  index: number,
  setActiveIndex: Dispatch<SetStateAction<number | null>>
}

export function UserItem({ user, index, setActiveIndex }: Props) {
  return (
    <div
      data-user={JSON.stringify(user)} 
      className="h-16 flex items-center relative"
    >
      <div
        onMouseEnter={() => setActiveIndex(index)}
        onMouseLeave={() => setActiveIndex(null)} 
        className="h-full w-full mx-4 flex items-center cursor-default gap-2 duration-300 ease-in-out hover:-translate-x-6"
      >
        <div className="h-12 w-12 overflow-hidden rounded-full bg-gray-500">
          <img 
            src={user.image} 
            className="w-full h-full object-cover"
            alt="" 
          />
        </div>
        <div>{user.fullname}</div>
      </div>
    </div>
  )
}