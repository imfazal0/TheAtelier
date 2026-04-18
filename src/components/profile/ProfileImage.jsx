import { RiLogoutBoxRLine } from "@remixicon/react"
import LogOutModal from "./LogOutModal"
import { useState } from "react"

const ProfileImage = ({ user }) => {
  const [showLogOutModal, setShowLogOutModal] = useState(false)
  function logOutModal() {
    setShowLogOutModal(true);
  }
  return (
    <section className='relative w-full h-1/3 flex items-center justify-center flex-col text-xl font-semibold gap-2'>
      <img src={user.photoURL} alt="Profile picture" className="w-20 aspect-square rounded-full border border-default " />
      <p>{user.displayName}</p>
      <p>{user.email}</p>
      <button className="default p-2 text-sm rounded-2xl flex gap-5 items-center px-5" onClick={logOutModal} >LogOut <RiLogoutBoxRLine size={18} /></button>
      {
        showLogOutModal && <LogOutModal setShowLogOutModal={setShowLogOutModal}/>
      }
    </section>
  )
}

export default ProfileImage