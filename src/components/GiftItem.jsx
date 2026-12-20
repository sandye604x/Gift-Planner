function GiftItem({ gift, onPurchased, onRemove }) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">

   <div>
      <span>{gift.name}</span>
      <p className="mb-0 text-muted">
    £{Number(gift.price || 0).toFixed(2)}
    </p>
  </div>

      <label className="d-flex align-items-center gap-2">
         <input
            type="checkbox"
            className="form-check-input"
            checked={gift.purchased}
            onChange={() => onPurchased(gift.id)}/>
            <span>Purchased</span>

          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => onRemove(gift.id)}>
          Remove
        </button>

        </label>
       
    </li>
  );
}

export default GiftItem;