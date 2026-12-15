'use client'
import './addcart.css'
import { useAuthContext } from '../context/AuthContext'
import { useCartContext } from '../context/CartContext'
import { useState } from "react"
import RegisterModal from '@/app/producto/(..)auth/register/page'
import AddModal from '../ui/add-modal/AddModal'
import { BagIcon } from '../ui/icons/LineIcons'

const AddCart = ({ item }) => {
    const { user } = useAuthContext()
    const { addToCart } = useCartContext()

    const [quantity, setQuantity] = useState(1)
    const [addMessage, setAddMessage] = useState(false)
    const [showModal, setShowModal] = useState(false)

    const addHandler = () => {
        if (!user.email || user.email == '') {
            setShowModal(true)
        } else {
            addToCart({ ...item, quantity })
            setAddMessage(!addMessage)
        }
    }

    return (
        <>
            {showModal && <RegisterModal onClose={() => setShowModal(false)} />}
            {addMessage ? <AddModal onCloseModal={setAddMessage} addMessage={addMessage} setAddMessage={setAddMessage} /> : null}

            <div className="buyRow">
                <div className="qtyStepper" role="group" aria-label="Cantidad">
                    <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Restar uno" disabled={quantity <= 1}>−</button>
                    <output aria-live="polite">{quantity}</output>
                    <button type="button" onClick={() => setQuantity((q) => q + 1)} aria-label="Sumar uno">+</button>
                </div>
                <button type="button" className="btn btnPrimary addCartBtn" onClick={addHandler}>
                    <BagIcon size={20} />
                    Agregar al carrito
                </button>
            </div>
        </>
    )
}

export default AddCart
