import { BrowserRouter } from "react-router-dom"
import AppLayout from "./layout"
import AppRoute from "./routes"
function App() {
  return (
    <BrowserRouter>
      <AppLayout>
        <AppRoute/>
      </AppLayout>
    </BrowserRouter>
  )
}

export default App