import AccountTable from "./component/AccountTable"
import Chart from "./component/Chart"
import DoughnutChart from "./component/DoughnutChart"
import Transactiontable from "./component/Transactiontable"
import Sidebar  from "./component/Sidebar"
import Info from "./component/Information"
import Navbar from "./component/Navbar"
import Statistic from "./component/Statistic"
import useThemeStore from "./utils/theme"


const App = () => {
  const theme = useThemeStore((state) => state.theme);
  return (
    <>
      <main className={`${theme}`}>
        <div className='w-full md:px-20 min-h-screen px-6 bg-slate-200  dark:bg-slate-900'>    
        <Navbar />
        <div className="px-0 md:px-5 2xl:px-20">
        <Info title = {"Dashboard"} subTitle={"Overview of your financial activities"} />
        <Statistic/>

        <div className='w-full flex flex-col-reverse md:flex-row justify-between items-center gap-8'>
          <Chart/>
          <DoughnutChart/>
        </div>

        <div className="w-full flex flex-col-reverse md:flex-row justify-between md:gap-10 items-center gap-0 2xl:gap-20">
          <Transactiontable/>
          <AccountTable/>
        </div>

        </div>
      </div>
      </main>


    </>
  )
}

export default App
