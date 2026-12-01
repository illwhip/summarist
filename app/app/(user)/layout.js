import SearchBar from "@/app/components/searchBar"
import SideBar from "@/app/components/sideBar"
import "/app/styles/user.css"
import CreateModal from "@/app/components/createModal"


export default function UserLayout({ children }) {
 
  return (
    <>
      <SearchBar />
      <SideBar />
      <CreateModal />
      {children}      
    </>
  )
}