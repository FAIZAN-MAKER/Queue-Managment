import React from 'react'

export const DisplayQueue = ({ queue, removeFromQueue, updateQueue }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'Waiting':
        return 'var(--warning)';
      case 'Serving':
        return 'var(--success)';
      default:
        return 'var(--text)';
    }
  }

  // Yahan humne filter lagaya taaki 'Completed' wale na dikhen
  const activeQueue = queue.filter(customer => customer.status !== 'Completed');

  return (
    <div className='queue-display'>
      <h2>Current Queue</h2>
      {activeQueue.length === 0 ? (
        <p className='empty-queue'>No customer data</p>
      ) : (
        <div className="queue-list">
          {activeQueue.map(customer => (
            <div className='queue-item' key={customer.id}>
              <div className="customer-info">
                <h3>{customer.name}</h3>
                <h3>{customer.service}</h3>
                <span
                  className='status'
                  style={{ color: getStatusColor(customer.status) }}
                >
                  {customer.status}
                </span>
              </div>
              <div className='actions'>
                {customer.status === 'Waiting' && (
                  <button
                    className='serve-btn'
                    onClick={() => updateQueue(customer.id, 'Serving')}
                  >
                    Serve
                  </button>
                )}
                {customer.status === 'Serving' && (
                  <button
                    className='complete-btn'
                    onClick={() => updateQueue(customer.id, 'Completed')}
                  >
                    Complete
                  </button>
                )}
                <button
                  className='remove-btn'
                  onClick={() => removeFromQueue(customer.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}