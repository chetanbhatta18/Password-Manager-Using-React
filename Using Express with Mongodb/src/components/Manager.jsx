import React, { useState, useEffect, useRef } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
  const [Password, setPassword] = useState({ url: "", password: "", username: "",id:"" })
  const [PasswordArray, setPasswordArray] = useState([])
  const [passVisible, setpassVisible] = useState("password");
  const getPasswords = async () => {
    let a = await fetch("http://localhost:3000/");
    let passport = await a.json()
    setPasswordArray(passport)
  }

  useEffect(() => {
    getPasswords();
  }, [])

  const showPassword = (e) => {
    if (e.target.src.includes("/eyecross.png")) {
      e.target.src = "/eye.png";
      setpassVisible("text")
    }
    else {
      e.target.src = "/eyecross.png";
      setpassVisible("password")
    }
  }
  const handleChange = (e) => {
    setPassword({ ...Password, [e.target.name]: e.target.value })

  }
  const savePassword = async (e) => {
    if (Password.url.length >= 3 && Password.username.length >= 3 && Password.password.length >= 3) {
      toast("Password Saved !!!");
      setPasswordArray([...PasswordArray, { ...Password, id: uuidv4(), visibility: false }])
      console.log(Password.id)
      await fetch("http://localhost:3000/", {
        method: "DELETE", headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({id:Password.id})
      })
      // localStorage.setItem("Passwords", JSON.stringify([...PasswordArray, { ...Password, id: uuidv4(),visibility:false }]))
      await fetch("http://localhost:3000/", {
        method: "POST", headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...Password, id: uuidv4(), visibility: false })
      })
      setPassword({ url: "", password: "", username: "" })

    }
    else {
      toast("Error : Password not saved !!!");
    }
  }
  const copyPassword = (text) => {
    toast("Copied to Clipboard");
    navigator.clipboard.writeText(text)
  }

  const handleEdit = (id) => {
    let editArray = PasswordArray.filter((item) => item.id === id)
    setPassword(editArray[0])
    console.log(editArray[0])
    let deleteArray = PasswordArray.filter((item) => item.id !== id)
    setPasswordArray(deleteArray)
    console.log(id)
    console.log(Password.id)
    // localStorage.setItem("Passwords",JSON.stringify(deleteArray))
  }

  const handleDelete = async(id) => {
    let c = confirm("Do you really want to delete this Password?")
    if (c) {
      toast("Password Deleted !!!");
      let deleteArray = PasswordArray.filter((item) => item.id !== id)
      setPasswordArray(deleteArray)
      await fetch("http://localhost:3000/", {
        method: "DELETE", headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({id})
      })
      // localStorage.setItem("Passwords", JSON.stringify(deleteArray))
    }
  }

  // getfullurl is used to get the full url for the site so that on clicking it opens the site in new tab
  const getFullUrl = (url) =>
    url.startsWith("http://") || url.startsWith("https://")
      ? url
      : `https://${url}`;


  const toggleVisibility = (id) => {
    setPasswordArray(prev =>
      prev.map(item =>
        item.id === id ? { ...item, visibility: !item.visibility } : item
      )
    )
  }


  return (
    <>
      <ToastContainer />
      <div className=' min-h-[83vh] '>

        <div className='w-[75%]  m-auto pt-7'>
          <div className=' py-3'>
            <div className=' flex flex-col items-center pb-4 '>
              <div className='font-bold text-4xl'>
                <span className='text-green-600 px-1'>&lt;</span>
                Pass
                <span className='text-green-600 px-1'>OP/&gt;</span>
              </div>
              <p className='font-semibold '>Your own Password Manager</p>
            </div>
            <div className='py-3 px-3  flex flex-col gap-7 justify-center items-center '>
              <input className='px-3 py-1 border-2 rounded-full w-full border-green-400 ' onChange={handleChange} value={Password.url} name={"url"} type="text" placeholder='Enter Website URL' />
              <div className='  flex max-[700px]:flex-col gap-1  min-[700px]:justify-between w-full'>
                <input className='px-3 py-1 border-2 max-[700px]:w-full rounded-full w-[55%] border-green-400 ' onChange={handleChange} value={Password.username} name={'username'} type="text" placeholder='Enter Username' />
                <div className='relative w-[44%] max-[700px]:w-full '>
                  <input className='px-3 py-1 border-2 rounded-full w-full max-[700px]:w-full border-green-400 ' onChange={handleChange} value={Password.password} name={"password"} type={passVisible} placeholder='Enter Password' />
                  <img src="/eyecross.png" width={25} className='absolute right-2 top-1.5 cursor-pointer z-10 ' onClick={showPassword} alt="" />
                </div>
              </div>
              <button onClick={savePassword} className='border-2 bg-green-400 cursor-pointer rounded-full flex gap-1 items-center py-1 px-6 min-[350px]:py-2 min-[350px]:px-8 min-[350px]:text-3xl font-semibold '>
                <lord-icon
                  src="https://cdn.lordicon.com/jgnvfzqg.json"
                  trigger="hover" >
                </lord-icon>
                Save
              </button>
            </div>
          </div>

          <h1 className='font-bold text-2xl px-4 py-1 '>Your Passwords</h1>
          {PasswordArray.length === 0 ? <div className='px-4 font-semibold text-xl text-center'>No Passwords to Show</div> : <table className="table-auto w-full text-xs sm:text-base rounded-md overflow-hidden mb-10">
            <thead className='bg-green-800 text-white'>
              <tr>
                <th className='py-2'>Site</th>
                <th className='py-2'>Username</th>
                <th className='py-2'>Password</th>
                <th className='py-2'>Actions</th>
              </tr>
            </thead>
            <tbody className='bg-green-100'>
              {PasswordArray.map((item) => {
                return <tr key={item.id}>
                  <td className='text-center py-1.5'>
                    <div className=' flex justify-center items-center gap-1'>
                      <a href={getFullUrl(item.url)} className='break-all min-w-0' target="_blank">{item.url}</a>
                      <div className='lordiconcopy size-7  cursor-pointer' onClick={() => { copyPassword(item.url) }} >
                        <lord-icon
                          style={{ "width": "30px", "height": "30px", "paddingTop": "3px", "paddingLeft": "3px" }}
                          src="https://cdn.lordicon.com/iykgtsbt.json"
                          trigger="hover" >
                        </lord-icon>
                      </div>

                    </div>
                  </td>
                  <td className='text-center py-1.5'>
                    <div className=' flex justify-center items-center gap-1'>

                      <span className="break-all min-w-0">{item.username}</span>
                      <div className='lordiconcopy size-7  cursor-pointer' onClick={() => { copyPassword(item.username) }} >
                        <lord-icon
                          style={{ "width": "30px", "height": "30px", "paddingTop": "3px", "paddingLeft": "3px" }}
                          src="https://cdn.lordicon.com/iykgtsbt.json"
                          trigger="hover" >
                        </lord-icon>
                      </div>
                    </div>
                  </td>
                  <td className='text-center py-1.5'>
                    <div className=' flex justify-center items-center gap-1'>
                      <span className="break-all min-w-0">{item.visibility ? item.password : "*".repeat(item.password.length)}</span>
                      <div className='px-1 cursor-pointer' ><img onClick={(e) => { toggleVisibility(item.id) }} src={item.visibility ? "/eye.png" : "/eyecross.png"} height={20} width={20} alt="" /></div>
                      <div className='lordiconcopy size-7  cursor-pointer' onClick={() => { copyPassword(item.password) }} >
                        <lord-icon
                          style={{ "width": "30px", "height": "30px", "paddingTop": "3px", "paddingLeft": "3px" }}
                          src="https://cdn.lordicon.com/iykgtsbt.json"
                          trigger="hover" >
                        </lord-icon>
                      </div>
                    </div>
                  </td>
                  <td className='text-center py-1.5'>
                    <span className='cursor-pointer mx-1' onClick={() => { handleEdit(item.id) }}>
                      <lord-icon
                        src="https://cdn.lordicon.com/gwlusjdu.json"
                        trigger="hover"
                        style={{ "width": "25px", "height": "25px" }}>
                      </lord-icon>
                    </span>
                    <span className='cursor-pointer mx-1' onClick={() => { handleDelete(item.id) }}>
                      <lord-icon
                        src="https://cdn.lordicon.com/skkahier.json"
                        trigger="hover"
                        style={{ "width": "25px", "height": "25px" }}>
                      </lord-icon>
                    </span>
                  </td>

                </tr>

              })}
            </tbody>
          </table>

          }

        </div>
      </div>
    </>
  )
}

export default Manager
