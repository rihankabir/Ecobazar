import { useSelector } from "react-redux";

function CartBadge(){


const totalQuantity = useSelector((state) => state.cart.totalQuantity);

return(
    <span className="badge bg-danger ms-2">{totalQuantity}</span>
)

}
export default CartBadge;