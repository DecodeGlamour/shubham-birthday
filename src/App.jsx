import { useState } from "react"
import PasscodePage from "./PasscodePage"
import BirthdayPage from "./BirthdayPage"
import CandlePage from "./CandlePage"
import GiftsPage from "./GiftsPage"
import TimelinePage from "./TimelinePage"
import FinalePage from "./FinalePage";

function App() {
  const [page, setPage] = useState(1)

  return (
    <div>
      {page === 1 && <PasscodePage onCorrect={() => setPage(2)} />}
      {page === 2 && <BirthdayPage onNext={() => setPage(3)} onBack={() => setPage(1)} />}
      {page === 3 && <CandlePage onNext={() => setPage(4)} onBack={() => setPage(2)} />}
      {page === 4 && <GiftsPage onNext={() => setPage(5)} onBack={() => setPage(3)}/>}
      {page === 5 && <TimelinePage onNext={() => setPage(6)} onBack={() => setPage(4)}/>}
      {page === 6 && <FinalePage onBack={() => setPage(5)}/>}
    </div>
  )
}

export default App