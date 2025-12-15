import { Route, Routes } from 'react-router-dom'
import { MainScreen } from '../components/screens/MainScreen/MainScreen'
import { Backlog } from '../components/screens/Backlog/Backlog'
import { Sprints } from '../components/screens/Sprints/Sprints'


export const AppRoutes = () => {
  return (
    <>
    <Routes>
      <Route path='/' element={<MainScreen/>}>
      <Route index element={<Backlog/>}/>
      <Route path='/sprint' element={<Sprints/>}/>
      <Route path='/backlog' element={<Backlog/>}/>
      </Route>
      
    </Routes>
    </>
  )
}
