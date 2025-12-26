import { IoIosMenu, IoMdNotificationsOutline } from 'react-icons/io'
import './Todolist.css'
import { MdDelete } from 'react-icons/md'
import { IoAddCircleSharp } from 'react-icons/io5'
import { FaRegNoteSticky } from 'react-icons/fa6'
import { useState } from 'react'

export function Todolist (){
    const [box, toggleBox] = useState(false);
    const [text, setText]= useState("")
    const [uniqueId, setUniqueId] = useState(0)

    const [isChecked, setIsChecked] = useState(false);

    // Displaying the value Array

    const [doList, setdoList] = useState([
        ])



    // To Do List Section
    const addTask = ()=> {
        if(text.trim() === '') return;
        setUniqueId(uniqueId+1);

        const newTask ={
            id : uniqueId,
            task: text,
            completed:false
        }

        setdoList([...doList, newTask])
        setText("")
    }

    const deleteTask =(taskId) =>{
        const newdoList = doList.filter((item,index)=> item.id !== taskId)
        setdoList(newdoList)
    }
    
    const handleCheck =(checkId) =>{
        setdoList (
            doList.map((item,index)=>(
                item.id === checkId ? {...item,completed: !item.completed}
                : 
                item
            ))
        )
    }

    return(
        <>
           <div className="cardContainer">
                <div className="taskTitle">
                    <div className="topsection">
                        <div className="menu">
                            <a href="#"><IoIosMenu className='taskMenu'/></a>
                        </div>
                        <div className="title">
                            <h2>All Tasks</h2>
                        </div>
                        <div className="alert">
                            <a href="#"><IoMdNotificationsOutline className='alertBell'/></a>
                        </div>
                    </div>

                    <div className="daysection">
                        <div className="days">
                            <a href="#" className="day">Today</a>
                            <a href="#" className="day">Daily</a>
                            <a href="#" className="day">Weekly</a>
                            <a href="#" className="day">Monthly</a>
                        </div>
                    </div>

                    <div className="manageList">
                        
                         <div className="addList">
                            <a href="#" className="manageicons" onClick={()=> toggleBox(!box)}>
                                <IoAddCircleSharp/>
                            </a>
                        </div>

                        <div className="delList">
                            <a href="#" className="manageicons">
                                <MdDelete/>
                            </a>
                        </div>
                    </div>


                    <div className="dataEntry" id='entrybox' style={{display: box ? "block" : "none"}}>
                        <div className="dataField">
                            <input type="text" id='dataAdd' value={text} onChange={(e)=>setText(e.target.value)}/>
                        </div>
                        <div className="saveData">
                            <button type='submit' className='saveBttn' onClick={addTask}>
                                Save List
                            </button>
                        </div>

                    </div>

                    <div className="cardlists">

            {doList.map ((item,index)=>
                 <div className="dolist" key={item}>
                            <div className="checkbox">
                                <input type="checkbox" name='check' onChange={()=>handleCheck(item.id)} />
                            </div>
                            <div className="dolistTitle">
                                <span className="listTitle">{item.task}</span>
                            </div>
                            {/* <div className="dolistTime">
                                <span className="listTime">{item.time}</span>
                            </div> */}
                            <div className="deleteTask"><a href="#" onClick={()=>deleteTask(item.id)}>Delete</a></div>
                        </div>
            )}
                    </div>

                    
                </div>
           </div>
        </>
    )
}