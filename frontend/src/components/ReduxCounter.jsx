import { useSelector, useDispatch } from "react-redux";

import {
  increment,
  decrement,
  reset,
  incrementByAmount
} from "../features/counter/counterSlice";

function ReduxCounter() {

  const count = useSelector((state) => state.counter.value);

  const dispatch = useDispatch();

  return (
    <div className="card p-4 shadow-sm">

      <h2>Redux Counter</h2>

      <h3 className="my-3">{count}</h3>

      <div className="d-flex gap-2">

        <button
          className="btn btn-success"
          onClick={() => dispatch(increment())}
        >
          Increment
        </button>

        <button
          className="btn btn-danger"
          onClick={() => dispatch(decrement())}
        >
          Decrement
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => dispatch(reset())}
        >
          Reset
        </button>
  <button
          className="btn btn-primary"
          onClick={() => dispatch(incrementByAmount(5))}
        >
          +5
        </button>

      </div>

    </div>
  );
}

export default ReduxCounter;