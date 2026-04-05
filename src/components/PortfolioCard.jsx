import "./PortfolioCard.css";

const PortfolioCard = () => {
  return (
    <div className="portfolio-card">
      <h3>Overall Portfolio</h3>

      <div className="portfolio-grid">
        <div>
          <p>Balance</p>
          <h2>$42,000</h2>
        </div>

        <div>
          <p>Income</p>
          <h2>$20,000</h2>
        </div>

        <div>
          <p>Expenses</p>
          <h2>$8,000</h2>
        </div>
      </div>
    </div>
  );
};

export default PortfolioCard;