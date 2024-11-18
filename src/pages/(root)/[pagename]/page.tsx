import { useParams } from 'react-router-dom'
import { Pagename } from '@src/components/pages/pagename/Pagename'

export default function Page() {
  const { pagename } = useParams()
  return <Pagename pagename={pagename} />
}
