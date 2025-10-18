import React, { useState } from 'react'
import { loadStripe } from '@stripe/stripe-js'

const public_stripe_key =
  'pk_test_51Oxl4RLfti1R0dn6MAql2h4JKqcWy4rNZ6dx7OOladRy8FD8YyKP9ZoOFJIUWivEjTigUqUuLIK4kVpOGBRYwqlo00tFATY1Xq'

const HomePage: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false)
  const handleSubscription = async () => {
    setLoading(true)
    const stripePromise = await loadStripe(public_stripe_key)
    const response: any = await fetch(
      'http://localhost:5000/create-stripe-session-subscription',
      {
        method: 'POST',
        headers: { 'Content-Type': 'Application/JSON' },
        body: JSON.stringify([
          { item: 'Online Video Editor', qty: '3', itemCode: '99' },
        ]),
      },
    )

    if (response.status === 409) {
      setLoading(false)
      const data = await response.json()
      if (data && data.redirectUrl) {
        window.location.href = data.redirectUrl // redirect to billing portal if user is already subscribed
      }
    } else {
      setLoading(false)

      const session = await response.json()
      stripePromise?.redirectToCheckout({
        sessionId: session.id,
      })
    }
  }

  return (
    <div className="App">
      <div
        style={{
          margin: '30px',
          borderWidth: '3px 9px 9px 9px',
          borderStyle: 'solid',
          borderColor: '#FF6633',
          height: '100px',
          borderRadius: '10px',
        }}
      >
        Online Video Editor <br />
        Charges - 200INR Per Month <br />
        Quantity - 3 Copies <br />
        <button onClick={() => handleSubscription()}> Subscribe Now! </button>
      </div>

      <div>{loading && 'Loading...'}</div>
    </div>
  )
}

export default HomePage
