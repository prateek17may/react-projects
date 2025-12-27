import React from 'react';
import { ArrowLongLeftIcon, ArrowLongRightIcon } from "@heroicons/react/24/outline";

const Controls = ({transferToRight,transferToLeft,disableLeft,disableRight}) => {
  return (
    <div>
      <button onClick={transferToRight} disabled={disableLeft}>
       <ArrowLongRightIcon className="h-6 w-6 text-gray-500" />
      </button>
      <button onClick={transferToLeft} disabled={disableRight}>
       <ArrowLongLeftIcon className="h-6 w-6 text-gray-500" />
      </button>
    </div>
  )
}

export default Controls