import React, { useState } from 'react'

const Crud = () => {
  const [getdata, setgetdata] = useState([])
  const [getinput, setgetinput] = useState('')
  const [editedindex,seteditedindex]=useState(-1)
  const[editedtext,seteditedtext]=useState('')

  const handlegetinput = (event) => {
    setgetinput(event.target.value)
  }
  const handletodolist = () => {
    const inputees = [...getdata, getinput]
    setgetdata(inputees)
    setgetinput('')
  }

  const removeitem = (index) => {
    const removeTheItems = getdata.filter((_,i) => {
    if (i===index) {
      return false
    }
    else{
      return true
    }
    })
    setgetdata(removeTheItems)
  }

  const startedit=(indexe)=>{
    seteditedindex(indexe)
    seteditedtext(getdata[indexe])
  }

const saveEdit=()=>{
  const update=[...getdata]
  update[editedindex]=editedtext
  setgetdata(update)
  seteditedindex(-1)
  seteditedtext('')
}

  return (
    <div>
      {/* Input and Add Button */}
      <div className='flex justify-center items-center mt-10 gap-7'>
        <input
          type="text"
          onChange={handlegetinput}
          value={getinput}
          className='border-2 border-black px-5 py-2 rounded-lg font-bold '
        />
        <button
          onClick={handletodolist}
          className='bg-blue-500 px-5 py-2 font-bold text-white rounded-lg'
        >
          Add
        </button>
      </div>

      {/* List */}
      <div className='flex justify-center items-center flex-col mt-6'>
        {getdata.map((item, index) => (
          <div key={index} className='flex mt-4 gap-4 items-center'>
            {editedindex === index ? (
              <>
                <input
                  type="text"
                  value={editedtext}
                  onChange={(e) => seteditedtext(e.target.value)}
                  className='border-2 border-black px-4 py-2 rounded-lg'
                />
                <button
                  onClick={saveEdit}
                  className='bg-green-500 px-4 py-2 rounded-lg text-white font-bold'
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <p className='bg-orange-600 px-8 font-bold text-white py-2 rounded-lg'>{item}</p>
                <button
                  onClick={() => startedit(index)}
                  className='bg-yellow-500 px-4 py-2 rounded-lg text-white font-bold'
                >
                  Edit
                </button>
                <button
                  onClick={() => removeitem(index)}
                  className='bg-red-500 px-4 py-2 rounded-lg text-white font-bold'
                >
                  X
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Crud