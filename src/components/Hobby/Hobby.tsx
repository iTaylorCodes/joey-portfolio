import { HobbyType } from '@/types/hobby'

export default function Hobby({ hobby }: { hobby: HobbyType }) {
  return (
    <div className='hobby'>
      <label className='hobby-emoji'>{hobby.emoji}</label>
      <h3 className='hobby-title'>{hobby.title}</h3>
      <p className='hobby-description'>{hobby.description}</p>
    </div>
  )
}
