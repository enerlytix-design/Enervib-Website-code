import ProgressBar from "@ramonak/react-progress-bar";

const progress_data = [
  {
    title: "Productivity",
    completed: 80,
  },
  {
    title: "Digital Marketing",
    completed: 75,
  },
  {
    title: "Technology",
    completed: 90,
  },
];

export default function AboutStyle3() {
  return (
    <section className="about-sec3 sec-ptb">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="sec-content h-100 d-flex justify-content-center flex-column">
              <h6 className="sec-sub-title">About Enervib India: Your 360° Partner in Industrial Reliability</h6>
              <h2 className="sec-title" style={{ fontSize: '17px', lineHeight: '1.6rem' }}>
                Welcome to Enervib India Pvt. Ltd. We are a premier solutions provider dedicated to elevating industrial performance across the World.

              </h2>
              <p className="sec-text" style={{ fontSize: '16px', lineHeight: '1.6rem' }}>
                Our strategic focus is on the crucial nexus of Reliability, Energy, and Maintenance. We empower your organization to transition from reactive maintenance to a proactive, predictive strategy. We achieve this by building your team's expertise through expert training, supporting you with specialized services, and equipping you with best-in-class technology.

              </p>



              <p className="sec-text" style={{ fontSize: '16px', lineHeight: '1.6rem' }}>
                <span className="ui-inactive-parent-1" style={{ fontSize: '20px', fontWeight: 'bold' }}> Our Mission </span> <br />
                Our mission is to train industrial professionals with world-class reliability knowledge, serve our clients with expert diagnostic and on-site services, and sell the highest quality condition monitoring products to ensure their operational success.
              </p>

              <p className="sec-text" style={{ fontSize: '16px', lineHeight: '1.6rem' }}>
                <span className="ui-inactive-parent-1" style={{ fontSize: '20px', fontWeight: 'bold' }}> Our Vision </span> <br />
                To be world's undisputed leader in industrial reliability, recognized for making zero unplanned downtime the standard for every client by pioneering the integration of expert training, specialized services, and smart monitoring technology.
              </p>
              {/* progressbar part start */}{" "}
              {/* {progress_data?.map((item, i) => (
                <div key={i} className="ab-progress">
                  <h2 className="progress-title">{item.title}</h2>
                  <ProgressBar
                    className="ui-progressbar"
                    completed={item.completed}
                    animateOnRender={true}
                    height="8px"
                    baseBgColor="#a1cebe"
                    bgColor="var(--thm-teal)"
                    labelClassName="ui-progressbar-label"
                  />
                </div>
              ))} */}
              {/* progressbar part end */}
            </div>
          </div>
          <div className="col-lg-6 tab-col-gap">
            <div className="sec-images">
              <div
                className="sec-img-one wow fadeInRight"
                data-wow-delay="0.5s"
                data-wow-duration="1500ms"
              >
                <img
                  src="/images/about/about111.png"
                  alt="about-img"
                  className="h-100"
                />
              </div>
              <div
                className="sec-img-two wow fadeInLeft"
                data-wow-delay="0.5s"
                data-wow-duration="1500ms"
              >
                <img
                  src="/images/about/image222.png"
                  alt="about-img"
                  className="h-100"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
