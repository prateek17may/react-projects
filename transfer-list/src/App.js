import React from 'react';
import TransferList from './TransferList';
import {items} from './Data'

const App = () => {
  return (
    <div className='App'>
       <TransferList initialItems={items}/>
    </div>
  )
}
export default App