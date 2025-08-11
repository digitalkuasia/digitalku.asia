import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import NotFound from "./Pages/Error/NotFound";
import IndexHome from "./Pages/Home/Index";
import IndexCookiePolicy from "./Pages/CookiePolicy/Index";
import IndexPrivacyPolicy from "./Pages/PrivacyPolicy/Index";
import IndexTermsAndCondition from "./Pages/TermsAndCondition/Index";
import IndexAntiAbusePolicy from "./Pages/AntiAbusePolicy/Index";
import IndexDataProcessingAddendum from "./Pages/DataProcessingAddendum/Index";
import IndexReturnAndRefundPolicy from "./Pages/ReturnAndRefundPolicy/Index";
import IndexDeliveryPolicy from "./Pages/DeliveryPolicy/Index";
import IndexTrademarkAndCopyright from "./Pages/TrademarkAndCopyright/Index";

function App() {
  const location = useLocation();

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<IndexHome />} />
          <Route path="/home" element={<IndexHome />} />
          <Route path="/cookie-policy" element={<IndexCookiePolicy />} />
          <Route path="/privacy-policy" element={<IndexPrivacyPolicy />} />
          <Route path="/anti-abuse-policy" element={<IndexAntiAbusePolicy />} />
          <Route
            path="/data-processing-addendum"
            element={<IndexDataProcessingAddendum />}
          />
          <Route
            path="/return-and-refund-policy"
            element={<IndexReturnAndRefundPolicy />}
          />
          <Route path="/delivery-policy" element={<IndexDeliveryPolicy />} />
          <Route
            path="/trademark-and-copyright"
            element={<IndexTrademarkAndCopyright />}
          />
          <Route
            path="/terms-and-condition"
            element={<IndexTermsAndCondition />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
