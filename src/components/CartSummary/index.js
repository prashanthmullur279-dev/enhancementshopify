import React, {useState} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import CartContext from '../../context/CartContext'
import './index.css'

// ForwardRef Trigger Button (IMPORTANT)
const CheckoutButton = React.forwardRef((props, ref) => (
  <button
    type="button"
    className="checkout-button"
    ref={ref}
    {...props}
  >
    Checkout
  </button>
))

const CartSummary = () => {
  const [isCodSelected, setIsCodSelected] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value

        let totalAmount = 0
        let totalItems = 0

        cartList.forEach(eachItem => {
          totalAmount += eachItem.price * eachItem.quantity
          totalItems += eachItem.quantity
        })

        return (
          <div className="cart-summary-container">
            <h1 className="order-total-heading">
              Order Total:
              <span className="order-total-value">
                {' '}Rs {totalAmount}/-
              </span>
            </h1>
            <p className="total-items">{totalItems} Items in cart</p>

            <Popup
              modal
              closeOnDocumentClick
              trigger={open => <CheckoutButton open={open} />}
            >
              {close => (
                <div className="payment-popup">
                  {showSuccess ? (
                    <div className="success-view">
                      <p className="success-text">
                        Your order has been placed successfully
                      </p>
                      <button
                        type="button"
                        className="confirm-button"
                        onClick={() => {
                          setShowSuccess(false)
                          setIsCodSelected(false)
                          close()
                        }}
                      >
                        Close
                      </button>
                    </div>
                  ) : (
                    <>
                      <h1 className="popup-heading">Payment Method</h1>

                      <div className="payment-options">
                        <label>
                          <input type="radio" disabled />
                          Card
                        </label>
                        <label>
                          <input type="radio" disabled />
                          Net Banking
                        </label>
                        <label>
                          <input type="radio" disabled />
                          UPI
                        </label>
                        <label>
                          <input type="radio" disabled />
                          Wallet
                        </label>
                        <label>
                          <input
                            type="radio"
                            name="payment"
                            onChange={() => setIsCodSelected(true)}
                          />
                          Cash on Delivery
                        </label>
                      </div>

                      <div className="order-summary">
                        <p>Items: {totalItems}</p>
                        <p>Total: Rs {totalAmount}/-</p>
                      </div>

                      <button
                        type="button"
                        className="confirm-button"
                        disabled={!isCodSelected}
                        onClick={() => setShowSuccess(true)}
                      >
                        Confirm Order
                      </button>
                    </>
                  )}
                </div>
              )}
            </Popup>
          </div>
        )
      }}
    </CartContext.Consumer>
  )
}

export default CartSummary
