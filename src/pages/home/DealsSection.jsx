import dealsImg from "../../assets/deals.png";

function DealsSection() {
  return (
    <section className="section__container deals__container">
      <div className="deals__image">
        <img src={dealsImg} />
      </div>
      <div className="deals__content">
        <h5>Get up to 20% discount</h5>
        <h4>Deals of this month</h4>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit
          repudiandae ratione neque. Error enim dolores cum ut ullam quas autem
          sed temporibus minima dolore praesentium, dolorem facere dicta sequi
          nostrum!
        </p>
        <div className="deals__countdown flex-wrap">
          <div className="deals__countdown__card">
            <h4>14</h4>
            <p>Days</p>
          </div>
          <div className="deals__countdown__card">
            <h4>20</h4>
            <p>Hours</p>
          </div>
          <div className="deals__countdown__card">
            <h4>50</h4>
            <p>Mins</p>
          </div>
          <div className="deals__countdown__card">
            <h4>45</h4>
            <p>Secs</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DealsSection;
