import React,{useState} from 'react';
import Checkbox from './Checkbox';
import { list } from './List';


const App = () => {
  const [listItems, setListItems] = useState(list);

  const handleChecked = (element,checkedValue) =>{
     const updatedList = listItems.map((item) => item.id === element.id ? {...item,checked:checkedValue}:item)
     setListItems(updatedList)
  }

  const handleSelectALL = (checkedValue) =>{
     const updatedList = listItems.map((item) => ({
       ...item,checked:checkedValue
     }))
     setListItems(updatedList)
  }
  return (
    <div className='App'>
      <div>
        <Checkbox label="SelectAll" className='children'
         checked={listItems.every((item)=>item.checked)}
         onChange={handleSelectALL}/>
         <form>
           {
             listItems.map((item)=>(
             <Checkbox key={item.id}
             label = {item.name}
             checked={item.checked}
             className='children mb-2'
             onChange={(checked) => handleChecked(item,checked)
            }
            />
           ))}
         </form>
      </div>
    </div>
  )
}
export default App
