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

export default function Business() {
  return (
    <section className="business-sec sec-ptb bg-light-greem">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="sec-content h-100 d-flex justify-content-center flex-column">
              <h6 className="sec-sub-title">🧭 Our Business Process: The Enervib Reliability Cycle</h6>
              <h2 className="sec-title" style={{ fontSize: '20px', lineHeight: '2rem' }}>
                Enervib India drives the shift from reactive maintenance to proactive asset intelligence through a structured lifecycle of knowledge transfer, service, and support.
              </h2>
              <p className="sec-text">
                We conduct Needs Assessment to find skill gaps, then implement customized Training Pathways to build in-house competency and establish a foundation of Empowered Personnel.
                We deploy IIoT Program Setup for smart monitoring, perform Diagnostic Service Delivery (troubleshooting, RCA, energy audits), and execute Precision Corrective Action (Alignment/Balancing) to ensure immediate Asset Health Improvement.
                We provide Product Recommendation & Supply of necessary CM/IIoT tools. We guarantee long-term success through Ongoing Support & Review, delivering Sustained Reliability and measured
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
            <div
              className="sec-images wow fadeInRight"
              data-wow-delay="500ms"
              data-wow-duration="1500ms"
            >
              <div className="sec-img-one">
                <img
                  src="/images/about/businesss.png"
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
