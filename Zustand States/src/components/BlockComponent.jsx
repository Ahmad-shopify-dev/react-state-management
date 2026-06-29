import React from 'react'
import { create, useStore } from 'zustand'

const useStoreState = create((set) => ({
    count: 0,
    updateCountByOne: () => {set(state => ({count: state.count + 1}))}
}))

function BlockComponent() {

    // useStore is also used to implement the store useStore(useStoreState, (state) => state.count);
    const count = useStoreState((state) => state.count);
    const updateCount = useStoreState((state) => state.updateCountByOne);

  return (
    <div>
      Count: {count}
      <button onClick={() => updateCount()}>Update Count</button>
    </div>
  )
}

export default BlockComponent
