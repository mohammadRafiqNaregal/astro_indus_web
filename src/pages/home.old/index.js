import React from "react";
import AppPaymentBanner from "./AppPaymentBanner/AppPaymentBanner";
import WealthManagementWidget from "./WealthManagementWidget/WealthManagementWidget";
import AppOverviewWidget from "./AppOverviewWidget/AppOverviewWidget";
import KarteJaBadhteJaWiget from "./KarteJaBadhteJaWidget/KarteJaBadhteJaWidget";
import TrustWidget from "./TrustWidget/TrustWidget";
import PartnerShowcaseWidget from "./PartnerShowcaseWidget/PartnerShowcaseWidget";
import BusinessOverviewWidget from "./BusinessOverviewWidget/BusinessOverviewWidget";
import InThePressWidget from "./InThePressWidget/InThePressWidget";
import AppStatsWidget from "./AppStatsWidget/AppStatsWidget";
import SEO from "../../components/seo";

import Layout from "../../components/Layout/Layout";

import "./index.css";

class HomePage extends React.Component {
    render() {
        return (
            <Layout showFLButton={true}>
                <SEO
                    title="PhonePe: UPI Payments, Investment, Insurance, Recharges, DTH &amp; More"
                    description="PhonePe is a Digital Wallet &amp; Online Payment App that allows you to make instant Money Transfers with UPI. Recharge Mobile, DTH, Pay Utility Bills, Buy/Invest in Gold, Mutual Funds, Insurance &amp; much more."
                    url="https://www.phonepe.com/"
                />
                <AppPaymentBanner />
                <WealthManagementWidget />
                <AppOverviewWidget />
                <KarteJaBadhteJaWiget />
                <TrustWidget />
                <PartnerShowcaseWidget />
                <BusinessOverviewWidget />
                <InThePressWidget />
                <AppStatsWidget />
            </Layout>
        );
    }
}

export default HomePage;
