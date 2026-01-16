import React, { useState } from 'react'
import "./App.css"
import QueueForm from './components/QueueForm';
import { DisplayQueue } from './components/DisplayQueue';

export default function App() {
  const [queue, setQueue] = useState([]);
  const addToqueue = (customer) => {
    setQueue([...queue, {...customer, id: Date.now(), status: 'Waiting' }]);
  };

  const removeFromQueue = (id) => {
    setQueue(queue.filter(customer => customer.id !== id));
  };

  const updateQueue = (id, newStatus) => {
    setQueue(queue.map(customer => customer.id === id? {...customer, status: newStatus} : customer));
  }
  return (
    <div className='app'>
      <header>
      <h1>Queue Management Application</h1>
      <p>This application helps manage customer queues efficiently.</p>
      </header>
      <main>
        <QueueForm addToQueue={addToqueue} />
        <DisplayQueue queue={queue} removeFromQueue={removeFromQueue} updateQueue={updateQueue} />
      </main>
    </div>
  )
}
