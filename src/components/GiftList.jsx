import { useState } from "react";
import GiftItem from "./GiftItem";

function GiftList({ people, gifts, setGifts }) {
  const [giftName, setGiftName] = useState("");
  const [recipientId, setRecipientId] = useState("");
  const [giftPrice, setGiftPrice] = useState("");

  function addGift(event) {
    event.preventDefault();

    if (!recipientId || !giftName.trim()) return;

    const newGift = {
      id: crypto.randomUUID(),
      recipientId: recipientId,
      name: giftName.trim(),
      price: Number(giftPrice) || 0,
      purchased: false,
    };

    setGifts([...gifts, newGift]);
    setGiftName("");
    setGiftPrice("");
  }

  function removeGift(id) {
    setGifts(gifts.filter((gift) => gift.id !== id));
  }

  function togglePurchased(id) {
    setGifts(
      gifts.map((gift) => {
        if (gift.id === id) {
          return { ...gift, purchased: !gift.purchased };
        }
        return gift;
      })
    );
  }

  return (
    <section className="gift-list mt-4">
      <h2>🎁Add Gifts</h2>

      <form onSubmit={addGift}>
        <select
          className="form-select mb-2"
          value={recipientId}
          onChange={(event) => setRecipientId(event.target.value)}
        >
          <option value="">Select a person</option>

          {people.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          className="form-control mb-2"
          placeholder="Enter a gift"
          value={giftName}
          onChange={(event) => setGiftName(event.target.value)}
        />
        
        <input type="number"
        className="form-control mb-2"
        placeholder="Gift price (£)"
        min="0"
        step="0.01"
        value={giftPrice}
        onChange={(event) => setGiftPrice(event.target.value)}
      />

        <button type="submit" className="btn btn-success">
          Add Gift
        </button>
      </form>
      
    <div className="recipient-gift-grid">
      {people.map((person) => (
        <div key={person.id} className=" recipient-gift-card">
          <h3>{person.name}</h3>

          <p className="recipient-total">
        Estimated Total: £
        {gifts
          .filter((gift) => gift.recipientId === person.id)
          .reduce((total, gift) => total + Number(gift.price || 0), 0)
          .toFixed(2)}
      </p>

          <ul className="list-group">
            {gifts
              .filter((gift) => gift.recipientId === person.id)
              .map((gift) => (
                <GiftItem
                  key={gift.id}
                  gift={gift}
                  onPurchased={togglePurchased}
                  onRemove={removeGift}
              />
              ))}
              
          </ul>
        </div>
      ))}
      </div>
    </section>
  );
}

export default GiftList;