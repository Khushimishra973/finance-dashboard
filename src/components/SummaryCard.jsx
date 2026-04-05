import "./SummaryCard.css";

const SummaryCard = ({ title, amount }) => {
  return (
    <div>
      <p>{title}</p>
      <h2>₹{amount}</h2>
    </div>
  );
};

export default SummaryCard;

