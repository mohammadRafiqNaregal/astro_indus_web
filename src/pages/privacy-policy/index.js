import React from "react";

import { privacyData } from "data/privacy-policy";
import "./index.css";

function IndexPage() {
  const pulseWebsiteUrl = "https://phonepe.com/pulse";

  return (
    <div className="privacy-policy">
      <div className="privacy-policy__content">
        <div className="privacy-policy__content__details">
          <section>
            <h2 className="privacy-policy__content__details__title">Privacy Policy</h2>

            <p className="privacy-policy__content__details__copy">
              PhonePe Pulse available at <u>{pulseWebsiteUrl}</u> (hereinafter referred to as “Pulse Website” or
              “Website”) is a website offered by PhonePe Limited (Formerly known as 'PhonePe Private Limited') (“PhonePe”), a company incorporated under the
              Companies Act, 1956 with its registered office at Unit No.001, Ground Floor, Boston House, Suren Road,
              Off. Andheri-Kurla Road, Andheri (East) Mumbai – 400 093, India. This policy describes how PhonePe and its
              Affiliates/Entities/Subsidiaries/Associates collect, store, use and otherwise process your information
              while using this Website. This Website shows trends, insights, blogs, statistics, and other
              content/information which is provided to you solely for informational purposes. The purpose of the Website
              is not to collect any personal information, however, information as stated in this Policy may be processed
              while you access the Website. By using/accessing the Website, you expressly agree to be bound by this
              Privacy Policy (“Policy”) and the applicable terms and conditions. We value the trust you place in us &
              respect your privacy. Hence, we maintain highest standards for user information privacy.
            </p>

            <p className="privacy-policy__content__details__copy">
              This Policy is published and shall be construed in accordance with the provisions of the Information
              Technology Act, 2000 including any amendments thereof, from time to time, the rules thereunder as
              applicable. If you do not agree with this Policy, we request you to not use or access this Website.
            </p>

            <ol>
              {privacyData?.map((item, i) => {
                if (typeof item === "string") return <li>{item}</li>;
                if (typeof item === "object" && Array.isArray(item.list)) {
                  return (
                    <li key={i}>
                      <h3>{item.title}</h3>

                      {item.subtitle ? <p>{item.subtitle}</p> : null}

                      <ul className="subItem" type={item.listtype}>
                        {item.list.map((subitem, index) => (
                          <li key={index}>{subitem}</li>
                        ))}
                      </ul>
                    </li>
                  );
                }
                if (typeof item === "object" && !Array.isArray(item.list)) {
                  return (
                    <li key={i}>
                      <h3>{item.title}</h3>

                      {item.subtitle ? <p>{item.subtitle}</p> : null}

                      <ol className="subItem" type={item.listtype}>
                        {Object.keys(item.list).map((subitem, index) => (
                          <li key={index}>
                            <h4>{subitem}</h4>

                            <p>{item.list[subitem]}</p>
                          </li>
                        ))}
                      </ol>
                    </li>
                  );
                }
                return null;
              })}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}

export default IndexPage;
